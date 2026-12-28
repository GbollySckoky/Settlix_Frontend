import axios from "axios";
import { clearAccessToken, getAccessToken } from "@/lib/constants/storage";


// Create a separate client per server request when using user credentials.
export function createApi() {
  const client = axios.create({
    baseURL: "https://settflix.onrender.com/api/v1",
    // timeout: 15000,
    headers: { Accept: "application/json" },
  });

  client.interceptors.request.use((config) => {
    const origin = typeof window === "undefined" ? undefined : window.location.origin;
    const base = new URL(client.defaults.baseURL!, origin);
    const target = new URL(client.getUri(config), origin);
    if (target.origin !== base.origin) {
      throw new Error("Use a separate client for requests outside the API origin.");
    }

    if (!config.auth && !config.headers.has("Authorization")) {
      const token = getAccessToken?.();
      if (token) config.headers.set("Authorization", `Bearer ${token}`);
    }
    return config;
  });

  // A late 401 from an older session must not clear a newer token.
  client.interceptors.response.use(undefined, (error: unknown) => {
    if (axios.isAxiosError(error) && error.response?.status === 401) {
      const token = getAccessToken();
      if (
        token &&
        error.config?.headers.get("Authorization") === `Bearer ${token}`
      ) {
        clearAccessToken();
        if (
          typeof window !== "undefined" &&
          window.location.pathname !== "/auth/login"
        ) {
          window.location.replace("/auth/login");
        }
      }
    }
    return Promise.reject(error);
  });

  return client;
}

export const api = createApi();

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
