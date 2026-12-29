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
  CreateMerchantApiKeyRequest,
  CreateMerchantApiKeyResponse,
  CreateCheckoutSessionRequest,
  CheckoutSessionResponse,
  AuditLog,
  AuditLogFilters,
  AuditLogsResponse,
  CustomerDetails,
  CustomerFilters,
  CustomersResponse,
  CreateLedgerAccountRequest,
  CreateMerchantRequest,
  CreateMerchantSettlementRequest,
  CreateMerchantRefundRequest,
  InviteMerchantMemberInput,
  LedgerAccount,
  LedgerEntry,
  LedgerFilters,
  LedgerJournal,
  LedgerListResponse,
  Merchant,
  MerchantPaymentAttemptFilters,
  MerchantPaymentAttemptsResponse,
  MerchantPayment,
  MerchantPaymentsResponse,
  MerchantApiResponse,
  MerchantApiKey,
  MerchantAnalyticsCurrency,
  MerchantAnalyticsFilters,
  MerchantAnalyticsResponse,
  MerchantInvitation,
  MerchantInvitationsResponse,
  MerchantListResponse,
  MerchantMember,
  MerchantMembersResponse,
  MerchantMe,
  MerchantProvider,
  MerchantProvidersResponse,
  MerchantRoutingProvider,
  MerchantSettlementDetails,
  MerchantSettlement,
  MerchantSettlementsResponse,
  MerchantRefund,
  MerchantRefundDetails,
  MerchantRefundsResponse,
  RegisterProviderRequest,
  ReportMerchantSettlementReceiptRequest,
  ReconciliationFilters,
  ReconciliationRecord,
  ReconciliationsResponse,
  UpdateProviderStatusRequest,
  VerifyMerchantProviderRequest,
  UpdateMerchantRoutingRequest,
  UpdateMerchantRequest,
  UpdateMerchantMemberRoleRequest,
} from "@/lib/interfaces/merchant-interface";

export const ClientHttps = {
  signup: async (payload: SignupRequest) => {
    const { data } = await api.post<AuthResponse>(
      MERCHANT_URL.signup,
      payload,
      {
        headers: { Authorization: false },
      },
    );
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
    const { data } = await api.get<MerchantListResponse>(
      MERCHANT_URL.merchants,
      {
        signal,
      },
    );
    return data;
  },
  merchant: async (merchantId: string, signal?: AbortSignal) => {
    const { data } = await api.get<MerchantApiResponse<Merchant>>(
      MERCHANT_URL.merchant(merchantId),
      { signal },
    );
    return data.data;
  },
  merchantMe: async (merchantId: string, signal?: AbortSignal) => {
    const { data } = await api.get<MerchantApiResponse<MerchantMe>>(
      MERCHANT_URL.me(merchantId),
      { signal },
    );
    return data.data;
  },
  merchantAnalytics: async (
    merchantId: string,
    filters: MerchantAnalyticsFilters = {},
    signal?: AbortSignal,
  ) => {
    const params: Record<string, string> = {};
    if (filters.from) params.from = filters.from;
    if (filters.to) params.to = filters.to;
    const { data } = await api.get<
      MerchantAnalyticsResponse | { data: MerchantAnalyticsCurrency[] }
    >(MERCHANT_URL.analytics(merchantId), { params, signal });
    return Array.isArray(data.data) ? data.data : (data.data.byCurrency ?? []);
  },
  merchantPaymentAttempts: async (
    merchantId: string,
    filters: MerchantPaymentAttemptFilters = {},
    signal?: AbortSignal,
  ) => {
    const params: Record<string, string> = {
      page: String(filters.page ?? 1),
      limit: String(filters.limit ?? 20),
    };
    for (const key of ["status", "gateway", "from", "to"] as const) {
      const value = filters[key];
      if (value) params[key] = value;
    }
    const { data } = await api.get<MerchantPaymentAttemptsResponse>(
      MERCHANT_URL.paymentAttempts(merchantId),
      { params, signal },
    );
    return data;
  },
  merchantPayments: async (
    merchantId: string,
    page = 1,
    limit = 20,
    signal?: AbortSignal,
  ) => {
    const { data } = await api.get<MerchantPaymentsResponse>(
      MERCHANT_URL.payments(merchantId),
      { params: { page, limit }, signal },
    );
    return data;
  },
  createCheckoutSession: async (
    merchantId: string,
    payload: CreateCheckoutSessionRequest,
  ) => {
    const { data } = await api.post<MerchantApiResponse<CheckoutSessionResponse>>(
      MERCHANT_URL.checkoutSessions(merchantId),
      payload,
    );
    return data.data;
  },
  merchantPayment: async (
    merchantId: string,
    paymentId: string,
    signal?: AbortSignal,
  ) => {
    const { data } = await api.get<MerchantApiResponse<MerchantPayment>>(
      MERCHANT_URL.payment(merchantId, paymentId),
      { signal },
    );
    return data.data;
  },
  merchantPaymentAttemptHistory: async (
    merchantId: string,
    paymentId: string,
    page = 1,
    limit = 20,
    signal?: AbortSignal,
  ) => {
    const { data } = await api.get<MerchantPaymentAttemptsResponse>(
      MERCHANT_URL.paymentAttemptsForPayment(merchantId, paymentId),
      { params: { page, limit }, signal },
    );
    return data;
  },
  merchantSettlements: async (
    merchantId: string,
    page = 1,
    limit = 20,
    signal?: AbortSignal,
  ) => {
    const { data } = await api.get<MerchantSettlementsResponse>(
      MERCHANT_URL.settlements(merchantId),
      { params: { page, limit }, signal },
    );
    return data;
  },
  merchantSettlement: async (
    merchantId: string,
    settlementId: string,
    signal?: AbortSignal,
  ) => {
    const { data } = await api.get<
      MerchantApiResponse<MerchantSettlementDetails>
    >(MERCHANT_URL.settlement(merchantId, settlementId), { signal });
    return data.data;
  },
  createMerchantSettlement: async (
    merchantId: string,
    payload: CreateMerchantSettlementRequest,
  ) => {
    const { data } = await api.post<MerchantApiResponse<MerchantSettlement>>(
      MERCHANT_URL.settlements(merchantId),
      payload,
    );
    return data;
  },
  reportMerchantSettlementReceipt: async (
    merchantId: string,
    settlementId: string,
    payload: ReportMerchantSettlementReceiptRequest,
  ) => {
    const { data } = await api.patch<
      MerchantApiResponse<MerchantSettlementDetails>
    >(MERCHANT_URL.settlementReceipt(merchantId, settlementId), payload);
    return data;
  },
  merchantRefunds: async (
    merchantId: string,
    page = 1,
    limit = 20,
    signal?: AbortSignal,
  ) => {
    const { data } = await api.get<MerchantRefundsResponse>(
      MERCHANT_URL.refunds(merchantId),
      { params: { page, limit }, signal },
    );
    return data;
  },
  merchantRefund: async (
    merchantId: string,
    refundId: string,
    signal?: AbortSignal,
  ) => {
    const { data } = await api.get<MerchantApiResponse<MerchantRefundDetails>>(
      MERCHANT_URL.refund(merchantId, refundId),
      { signal },
    );
    return data.data;
  },
  createMerchantRefund: async (
    merchantId: string,
    payload: CreateMerchantRefundRequest,
  ) => {
    const { data } = await api.post<MerchantApiResponse<MerchantRefund>>(
      MERCHANT_URL.refunds(merchantId),
      payload,
    );
    return data;
  },
  refreshMerchantRefund: async (merchantId: string, refundId: string) => {
    const { data } = await api.post<MerchantApiResponse<MerchantRefundDetails>>(
      MERCHANT_URL.refreshRefund(merchantId, refundId),
    );
    return data;
  },
  createMerchant: async (payload: CreateMerchantRequest) => {
    const { data } = await api.post<MerchantApiResponse<Merchant>>(
      MERCHANT_URL.merchants,
      payload,
    );
    return data;
  },
  updateMerchant: async (
    merchantId: string,
    payload: UpdateMerchantRequest,
  ) => {
    const { data } = await api.patch<MerchantApiResponse<Merchant>>(
      MERCHANT_URL.merchant(merchantId),
      payload,
    );
    return data;
  },
  merchantMembers: async (
    merchantId: string,
    page = 1,
    limit = 20,
    signal?: AbortSignal,
  ) => {
    const { data } = await api.get<MerchantMembersResponse>(
      MERCHANT_URL.members(merchantId),
      { params: { page, limit }, signal },
    );
    return data;
  },
  merchantApiKeys: async (merchantId: string, signal?: AbortSignal) => {
    const { data } = await api.get<MerchantApiResponse<MerchantApiKey[]>>(
      MERCHANT_URL.apiKeys(merchantId),
      { signal },
    );
    return data.data;
  },
  createMerchantApiKey: async (
    merchantId: string,
    payload: CreateMerchantApiKeyRequest,
  ) => {
    const { data } = await api.post<MerchantApiResponse<CreateMerchantApiKeyResponse>>(
      MERCHANT_URL.apiKeys(merchantId),
      payload,
    );
    return data.data;
  },
  revokeMerchantApiKey: async (merchantId: string, keyId: string) => {
    const { data } = await api.delete<MerchantApiResponse<unknown>>(
      MERCHANT_URL.apiKey(merchantId, keyId),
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
  merchantInvitations: async (
    merchantId: string,
    page = 1,
    limit = 20,
    signal?: AbortSignal,
  ) => {
    const { data } = await api.get<MerchantInvitationsResponse>(
      MERCHANT_URL.invitations(merchantId),
      { params: { page, limit }, signal },
    );
    return data;
  },
  revokeMerchantInvitation: async (
    merchantId: string,
    invitationId: string,
  ) => {
    const { data } = await api.patch<MerchantApiResponse<unknown>>(
      MERCHANT_URL.revokeInvitation(merchantId, invitationId),
    );
    return data;
  },
  updateMerchantMemberRole: async ({
    merchantId,
    memberId,
    role,
  }: UpdateMerchantMemberRoleRequest) => {
    const { data } = await api.patch<MerchantApiResponse<MerchantMember>>(
      MERCHANT_URL.memberRole(merchantId, memberId),
      { role },
    );
    return data;
  },
  removeMerchantMember: async (merchantId: string, memberId: string) => {
    const { data } = await api.delete<MerchantApiResponse<unknown>>(
      MERCHANT_URL.member(merchantId, memberId),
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
  auditLogs: async (
    merchantId: string,
    filters: AuditLogFilters = {},
    signal?: AbortSignal,
  ) => {
    const params: Record<string, string> = {
      page: String(filters.page ?? 1),
      limit: String(filters.limit ?? 20),
    };

    for (const key of [
      "action",
      "actorId",
      "resourceId",
      "from",
      "to",
    ] as const) {
      const value = filters[key]?.trim();
      if (value) params[key] = value;
    }

    const { data } = await api.get<AuditLogsResponse>(
      MERCHANT_URL.auditLogs(merchantId),
      { params, signal },
    );
    return data;
  },
  auditLog: async (merchantId: string, logId: string, signal?: AbortSignal) => {
    const { data } = await api.get<MerchantApiResponse<AuditLog>>(
      MERCHANT_URL.auditLog(merchantId, logId),
      { signal },
    );
    return data.data;
  },
  reconciliations: async (
    merchantId: string,
    filters: ReconciliationFilters = {},
    signal?: AbortSignal,
  ) => {
    const params: Record<string, string> = {
      page: String(filters.page ?? 1),
      limit: String(filters.limit ?? 20),
    };
    if (filters.paymentId?.trim()) params.paymentId = filters.paymentId.trim();
    if (filters.outcome) params.outcome = filters.outcome;

    const { data } = await api.get<ReconciliationsResponse>(
      MERCHANT_URL.reconciliations(merchantId),
      { params, signal },
    );
    return data;
  },
  reconcilePayment: async (merchantId: string, paymentId: string) => {
    const { data } = await api.post<MerchantApiResponse<ReconciliationRecord>>(
      MERCHANT_URL.reconciliation(merchantId, paymentId),
    );
    return data;
  },
  customers: async (
    merchantId: string,
    filters: CustomerFilters = {},
    signal?: AbortSignal,
  ) => {
    const params: Record<string, string> = {
      page: String(filters.page ?? 1),
      limit: String(filters.limit ?? 20),
    };

    for (const key of [
      "email",
      "phone",
      "search",
      "createdFrom",
      "createdTo",
    ] as const) {
      const value = filters[key]?.trim();
      if (value) params[key] = value;
    }

    const { data } = await api.get<CustomersResponse>(
      MERCHANT_URL.customers(merchantId),
      { params, signal },
    );
    return data;
  },
  customerByEmail: async (
    merchantId: string,
    email: string,
    signal?: AbortSignal,
  ) => {
    const { data } = await api.get<MerchantApiResponse<CustomerDetails>>(
      MERCHANT_URL.customerByEmail(merchantId),
      { params: { email }, signal },
    );
    return data.data;
  },
  customer: async (
    merchantId: string,
    customerId: string,
    signal?: AbortSignal,
  ) => {
    const { data } = await api.get<MerchantApiResponse<CustomerDetails>>(
      MERCHANT_URL.customer(merchantId, customerId),
      { signal },
    );
    return data.data;
  },
  providers: async (merchantId: string, signal?: AbortSignal) => {
    const { data } = await api.get<MerchantProvidersResponse>(
      MERCHANT_URL.providers(merchantId),
      { signal },
    );
    return data.data;
  },
  registerProvider: async (
    merchantId: string,
    payload: RegisterProviderRequest,
  ) => {
    const { data } = await api.post<MerchantApiResponse<MerchantProvider>>(
      MERCHANT_URL.providers(merchantId),
      payload,
    );
    return data;
  },
  updateProviderStatus: async ({
    merchantId,
    id,
    isActive,
  }: UpdateProviderStatusRequest) => {
    const { data } = await api.patch<MerchantApiResponse<MerchantProvider>>(
      MERCHANT_URL.provider(merchantId, id),
      { isActive },
    );
    return data;
  },
  verifyMerchantProvider: async ({
    merchantId,
    id,
  }: VerifyMerchantProviderRequest) => {
    const { data } = await api.post<MerchantApiResponse<MerchantProvider>>(
      MERCHANT_URL.verifyProvider(merchantId, id),
    );
    return data;
  },
  merchantRouting: async (merchantId: string, signal?: AbortSignal) => {
    const { data } = await api.get<{ data: MerchantRoutingProvider[] }>(
      MERCHANT_URL.merchantRouting(merchantId),
      { signal },
    );
    return data.data;
  },
  updateMerchantRouting: async ({
    merchantId,
    providerId,
    priority,
  }: UpdateMerchantRoutingRequest) => {
    if (!Number.isInteger(priority) || priority < 1 || priority > 1000) {
      throw new RangeError("Priority must be an integer from 1 to 1000.");
    }
    const { data } = await api.patch<
      MerchantApiResponse<MerchantRoutingProvider>
    >(MERCHANT_URL.merchantRoutingProvider(merchantId, providerId), {
      priority,
    });
    return data;
  },
  createLedgerAccount: async (
    merchantId: string,
    payload: CreateLedgerAccountRequest,
  ) => {
    const { data } = await api.post<MerchantApiResponse<LedgerAccount>>(
      MERCHANT_URL.ledgerAccounts(merchantId),
      payload,
    );
    return data;
  },
  ledgerAccounts: async (
    merchantId: string,
    filters: LedgerFilters = {},
    signal?: AbortSignal,
  ) => {
    const { data } = await api.get<LedgerListResponse<LedgerAccount>>(
      MERCHANT_URL.ledgerAccounts(merchantId),
      {
        params: {
          page: filters.page ?? 1,
          limit: filters.limit ?? 20,
          from: filters.from,
          to: filters.to,
        },
        signal,
      },
    );
    return data;
  },
  ledgerJournals: async (
    merchantId: string,
    filters: LedgerFilters = {},
    signal?: AbortSignal,
  ) => {
    const { data } = await api.get<LedgerListResponse<LedgerJournal>>(
      MERCHANT_URL.ledgerJournals(merchantId),
      {
        params: {
          page: filters.page ?? 1,
          limit: filters.limit ?? 20,
          from: filters.from,
          to: filters.to,
        },
        signal,
      },
    );
    return data;
  },
  ledgerEntries: async (
    merchantId: string,
    filters: LedgerFilters = {},
    signal?: AbortSignal,
  ) => {
    const { data } = await api.get<LedgerListResponse<LedgerEntry>>(
      MERCHANT_URL.ledgerEntries(merchantId),
      {
        params: {
          page: filters.page ?? 1,
          limit: filters.limit ?? 20,
          from: filters.from,
          to: filters.to,
        },
        signal,
      },
    );
    return data;
  },
};
