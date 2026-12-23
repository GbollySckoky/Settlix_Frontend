import { api } from "./api";

export const Service = {
  login: (url: string, credentials: Record<string, unknown>) =>
    api.post(url, credentials),
};
