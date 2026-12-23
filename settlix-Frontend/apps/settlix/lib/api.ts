import axios from "axios";
import {
  getAccessToken as readToken,
  clearAccessToken,
} from "../app/constants/storage";

type ApiOptions = {
  getAccessToken?: () => string | null | undefined;
  onUnauthorized?: () => void;
};

// Create a separate client per server request when using user credentials.
export function createApi({ getAccessToken, onUnauthorized }: ApiOptions = {}) {
  const client = axios.create({
    baseURL:
      (typeof window === "undefined" && process.env.BASE_URL) ||
      process.env.NEXT_PUBLIC_API_URL ||
      "/api",
    timeout: 15000,
    headers: { Accept: "application/json" },
  });

  client.interceptors.request.use((config) => {
    const origin =
      typeof window === "undefined" ? undefined : window.location.origin;
    const base = new URL(client.defaults.baseURL!, origin);
    const target = new URL(client.getUri(config), origin);
    if (target.origin !== base.origin) {
      throw new Error(
        "Use a separate client for requests outside the API origin.",
      );
    }

    if (!config.auth && !config.headers.has("Authorization")) {
      const token = getAccessToken?.();
      if (token) config.headers.set("Authorization", `Bearer ${token}`);
    }
    return config;
  });

  client.interceptors.response.use(undefined, (error: unknown) => {
    if (axios.isAxiosError(error) && error.response?.status === 401) {
      onUnauthorized?.();
    }
    return Promise.reject(error);
  });

  return client;
}

export const api = createApi({ getAccessToken: readToken });

// A late 401 from an older session must not clear a newer token.
api.interceptors.response.use(undefined, (error: unknown) => {
  if (axios.isAxiosError(error) && error.response?.status === 401) {
    const token = readToken();
    if (
      token &&
      error.config?.headers.get("Authorization") === `Bearer ${token}`
    ) {
      clearAccessToken();
    }
  }
  return Promise.reject(error);
});

export function getApiErrorMessage(error: unknown): string {
  if (axios.isCancel(error)) return "Request canceled.";
  if (!axios.isAxiosError(error)) return "Something went wrong.";
  if (error.code === "ECONNABORTED" || error.code === "ETIMEDOUT") {
    return "The request timed out. Please try again.";
  }
  if (!error.response) return "Could not reach the server.";
  const message = error.response.data?.message;
  return typeof message === "string" && message.trim()
    ? message
    : `Request failed (HTTP ${error.response.status}).`;
}
