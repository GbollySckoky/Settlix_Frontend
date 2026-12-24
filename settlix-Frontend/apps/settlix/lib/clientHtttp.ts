import { api } from "@/lib/api";
import { ENDPOINTURL } from "@/lib/constants/endpoint";
import type { Login } from "@/lib/interface/login-interface";

export const ClientHttps = {
  login: async (payload: Login) => {
    return await api.post(ENDPOINTURL.login, payload);
  },
};
