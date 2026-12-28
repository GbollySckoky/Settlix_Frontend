import { api } from "@/lib/api";
import { MERCHANT_URL } from "@/lib/constants/endpoints";
import type {
  AuthResponse,
  ForgotPasswordRequest,
  LoginRequest,
  LoginPayload,
  ResendVerificationRequest,
  ResetPasswordRequest,
  SignupRequest,
  VerifyEmailRequest,
} from "@/lib/interfaces/auth-interface";

export const ClientHttps = {
  signup: async (payload: SignupRequest) => {
    const { data } = await api.post<AuthResponse>(MERCHANT_URL.signup, payload, {
      headers: { Authorization: false },
    });
    return data;
  },
  resendVerification: async (payload: ResendVerificationRequest) => {
    const { data } = await api.post<AuthResponse>(
      MERCHANT_URL.resendVerification,
      payload,
      { headers: { Authorization: false } },
    );
    return data;
  },
  login: async (payload: LoginRequest) => {
    const { data } = await api.post<AuthResponse<LoginPayload>>(
      MERCHANT_URL.login,
      payload,
      {
        headers: { Authorization: false },
      },
    );
    return data;
  },
  verifyEmail: async (payload: VerifyEmailRequest) => {
    const { data } = await api.post<AuthResponse>(
      MERCHANT_URL.verifyEmail,
      payload,
      { headers: { Authorization: false } },
    );
    return data;
  },
  forgotPassword: async (payload: ForgotPasswordRequest) => {
    const { data } = await api.post<AuthResponse>(
      MERCHANT_URL.forgotPassword,
      payload,
      { headers: { Authorization: false } },
    );
    return data;
  },
  resetPassword: async (payload: ResetPasswordRequest) => {
    const { data } = await api.post<AuthResponse>(
      MERCHANT_URL.resetPassword,
      payload,
      { headers: { Authorization: false } },
    );
    return data;
  },
};
