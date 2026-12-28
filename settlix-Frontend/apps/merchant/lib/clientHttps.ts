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
import type {
  AcceptMerchantInvitationRequest,
  CreateMerchantRequest,
  InviteMerchantMemberInput,
  Merchant,
  MerchantApiResponse,
  MerchantInvitation,
  MerchantListResponse,
  MerchantMembersResponse,
} from "@/lib/interfaces/merchant-interface";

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
  merchants: async (signal?: AbortSignal) => {
    const { data } = await api.get<MerchantListResponse>(MERCHANT_URL.merchants, {
      signal,
    });
    return data;
  },
  merchant: async (merchantId: string, signal?: AbortSignal) => {
    const { data } = await api.get<MerchantApiResponse<Merchant>>(
      MERCHANT_URL.merchant(merchantId),
      { signal },
    );
    return data.data;
  },
  createMerchant: async (payload: CreateMerchantRequest) => {
    const { data } = await api.post<MerchantApiResponse<Merchant>>(
      MERCHANT_URL.merchants,
      payload,
    );
    return data;
  },
  merchantMembers: async (merchantId: string, signal?: AbortSignal) => {
    const { data } = await api.get<MerchantMembersResponse>(
      MERCHANT_URL.members(merchantId),
      { signal },
    );
    return data;
  },
  inviteMerchantMember: async ({
    merchantId,
    ...payload
  }: InviteMerchantMemberInput) => {
    const { data } = await api.post<MerchantApiResponse<MerchantInvitation>>(
      MERCHANT_URL.invite(merchantId),
      payload,
    );
    return data;
  },
  acceptMerchantInvitation: async (
    payload: AcceptMerchantInvitationRequest,
  ) => {
    const { data } = await api.post<MerchantApiResponse<unknown>>(
      MERCHANT_URL.acceptInvitation,
      payload,
      { headers: { Authorization: false } },
    );
    return data;
  },
};
