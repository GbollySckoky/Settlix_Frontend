import type {
  ProviderParams,
  Provider,
} from "@/lib/interface/provider-interface";
import type {
  Reconciliation,
  ReconciliationParams,
  ReconciliationDetails,
  UnreconciledPayment,
} from "@/lib/interface/reconciliation-interface";
import type {
  WebhookParams,
  WebhookResponse,
  WebhookRetryResult,
} from "@/lib/interface/webhook-interface";
import type {
  Payment,
  PaymentParams,
  PaymentDetails,
  PaymentAttempt,
  PaymentAttemptParams,
} from "@/lib/interface/payment-interface";
import type {
  LedgerAccount,
  LedgerEntry,
  LedgerJournal,
} from "@/lib/interface/ledger-interface";
import type {
  Settlement,
  SettlementDetails,
  Refund,
  RefundDetails,
} from "@/lib/interface/finance-interface";
import { api } from "@/lib/api";
import { ENDPOINTURL } from "@/lib/constants/endpoint";
import type {
  Customer,
  CustomerDetails,
  CustomerParams,
} from "@/lib/interface/customer-interface";
import type { AuditLog } from "@/lib/interface/audit-log-interface";
import type {
  PaginationParams,
  RecordParams,
  PaginatedResponse,
} from "@/lib/interface/pagination-interface";
import type { Login } from "@/lib/interface/login-interface";
import type {
  ForgotPasswordRequest,
  ResetPasswordRequest,
} from "@/lib/interface/password-recovery-interface";

import type {
  Owner,
  Check,
  PlatformAnalytics,
  PaymentAnalytics,
  OverviewPeriod,
} from "@/lib/interface/overview-interface";
import type {
  Merchant,
  MerchantParams,
  MerchantUser,
  MerchantMember,
  MerchantTransaction,
  MerchantTransactionParams,
  MerchantRouting,
  MerchantPriority,
  UpdateMerchantRouting,
} from "@/lib/interface/merchant-interface";

async function getPage<T>(
  url: string,
  params: URLSearchParams,
  signal?: AbortSignal,
) {
  const { data } = await api.get<PaginatedResponse<T>>(url, { params, signal });
  return data;
}

async function updateStatus(url: string) {
  const { data } = await api.patch<{ data: Merchant }>(url);
  return data.data;
}

async function list<T>(
  url: string,
  signal: AbortSignal,
  params?: OverviewPeriod & { outcome?: string },
) {
  const rows: T[] = [];
  for (let page = 1; ; page++) {
    const { data } = await api.get<PaginatedResponse<T>>(url, {
      signal,
      params: { ...params, page, limit: 100 },
    });
    rows.push(...data.data);
    if (page >= data.pagination.totalPages) return rows;
  }
}

function recordParams({
  page = 1,
  limit = 20,
  merchantId,
  from,
  to,
}: RecordParams) {
  const params = new URLSearchParams({
    page: page.toString(),
    limit: limit.toString(),
  });
  if (merchantId) params.append("merchantId", merchantId);
  if (from) params.append("from", from);
  if (to) params.append("to", to);

  return params;
}

function transactionParams(filters: PaymentParams) {
  const params = recordParams(filters);
  if (filters.status) params.append("status", filters.status);
  if (filters.reference?.trim())
    params.append("reference", filters.reference.trim());
  return params;
}

import type {
  StaffMember,
  Invitation,
  StaffInvite,
  AcceptInvite,
  AdminIdentity,
  StaffRole,
} from "@/lib/interface/staff-interface";

export const ClientHttps = {
  analytics: async (signal: AbortSignal) => {
    const { data } = await api.get<{ data: PlatformAnalytics }>(
      ENDPOINTURL.analytics,
      { signal },
    );
    return data.data;
  },
  paymentAnalytics: async (params: OverviewPeriod, signal: AbortSignal) => {
    const { data } = await api.get<{ data: PaymentAnalytics[] }>(
      ENDPOINTURL.paymentAnalytics,
      { params, signal },
    );
    return data.data;
  },
  settlements: (filters: RecordParams, signal: AbortSignal) =>
    getPage<Settlement>(ENDPOINTURL.settlements, recordParams(filters), signal),
  settlement: async (id: string, signal: AbortSignal) => {
    const { data } = await api.get<{ data: SettlementDetails }>(
      ENDPOINTURL.settlement(id),
      { signal },
    );
    return data.data;
  },
  refunds: (filters: RecordParams, signal: AbortSignal) =>
    getPage<Refund>(ENDPOINTURL.refunds, recordParams(filters), signal),
  refund: async (id: string, signal: AbortSignal) => {
    const { data } = await api.get<{ data: RefundDetails }>(
      ENDPOINTURL.refund(id),
      { signal },
    );
    return data.data;
  },
  ledgerAccounts: (filters: RecordParams, signal: AbortSignal) =>
    getPage<LedgerAccount>(
      ENDPOINTURL.ledgerAccounts,
      recordParams(filters),
      signal,
    ),
  ledgerEntries: (filters: RecordParams, signal: AbortSignal) =>
    getPage<LedgerEntry>(
      ENDPOINTURL.ledgerEntries,
      recordParams(filters),
      signal,
    ),
  ledgerJournals: (filters: RecordParams, signal: AbortSignal) =>
    getPage<LedgerJournal>(
      ENDPOINTURL.ledgerJournals,
      recordParams(filters),
      signal,
    ),
  me: async (signal: AbortSignal) =>
    (await api.get<{ data: AdminIdentity }>(ENDPOINTURL.me, { signal })).data
      .data,
  staff: (page: number, signal: AbortSignal) =>
    getPage<StaffMember>(ENDPOINTURL.staff, recordParams({ page }), signal),
  invitations: (page: number, signal: AbortSignal) =>
    getPage<Invitation>(
      ENDPOINTURL.invitations,
      recordParams({ page }),
      signal,
    ),
  invite: async (body: StaffInvite) => {
    await api.post(ENDPOINTURL.invite, body);
  },
  acceptInvite: async (body: AcceptInvite) => {
    await api.post(ENDPOINTURL.acceptInvite, body, {
      headers: { Authorization: false },
    });
  },
  revoke: async (id: string) => {
    await api.patch(ENDPOINTURL.revokeInvitation(id));
  },
  role: async (id: string, role: StaffRole) => {
    await api.patch(ENDPOINTURL.staffRole(id), { role });
  },
  deactivate: async (id: string) => {
    await api.patch(ENDPOINTURL.deactivateStaff(id));
  },
  reactivate: async (id: string) => {
    await api.patch(ENDPOINTURL.reactivateStaff(id));
  },
  webhooks: async (
    { state = "failed", page = 1, limit = 20 }: WebhookParams = {},
    signal?: AbortSignal,
  ) => {
    const params = recordParams({ page, limit });
    params.append("state", state);
    const { data } = await api.get<{ data: WebhookResponse }>(
      ENDPOINTURL.webhooks,
      { params, signal },
    );
    return data.data;
  },
  retryWebhook: async (id: string) => {
    const { data } = await api.post<{ data: WebhookRetryResult }>(
      ENDPOINTURL.retryWebhook(id),
    );
    return data.data;
  },
  login: async (payload: Login) => {
    return await api.post(ENDPOINTURL.login, payload);
  },
  forgotPassword: async (payload: ForgotPasswordRequest) => {
    await api.post(ENDPOINTURL.forgotPassword, payload, {
      headers: { Authorization: false },
    });
  },
  resetPassword: async (payload: ResetPasswordRequest) => {
    await api.post(ENDPOINTURL.resetPassword, payload, {
      headers: { Authorization: false },
    });
  },
  transactions: (filters: PaymentParams = {}, signal?: AbortSignal) =>
    getPage<Payment>(
      ENDPOINTURL.transactions,
      transactionParams(filters),
      signal,
    ),
  transaction: async (id: string, signal?: AbortSignal) => {
    const { data } = await api.get<{ data: PaymentDetails }>(
      ENDPOINTURL.transaction(id),
      { signal },
    );
    return data.data;
  },
  transactionAttempts: (
    id: string,
    filters: PaymentAttemptParams = {},
    signal?: AbortSignal,
  ) => {
    const params = recordParams(filters);
    if (filters.gateway) params.append("gateway", filters.gateway);
    if (filters.status) params.append("status", filters.status);
    return getPage<PaymentAttempt>(
      ENDPOINTURL.transactionAttempts(id),
      params,
      signal,
    );
  },
  paymentAttempts: (filters: PaymentAttemptParams = {}, signal?: AbortSignal) => {
    const params = recordParams(filters);
    if (filters.gateway) params.append("gateway", filters.gateway);
    if (filters.status) params.append("status", filters.status);
    return getPage<PaymentAttempt>(ENDPOINTURL.paymentAttempts, params, signal);
  },
  allTransactions: (params: OverviewPeriod, signal: AbortSignal) =>
    list<Payment>(ENDPOINTURL.transactions, signal, params),
  reconciliations: (
    filters: ReconciliationParams = {},
    signal?: AbortSignal,
  ) => {
    const params = recordParams(filters);
    if (filters.outcome) params.append("outcome", filters.outcome);
    return getPage<Reconciliation>(ENDPOINTURL.reconciliations, params, signal);
  },
  reconciliation: async (id: string, signal?: AbortSignal) => {
    const { data } = await api.get<{ data: ReconciliationDetails }>(
      ENDPOINTURL.reconciliation(id),
      { signal },
    );
    return data.data;
  },
  unreconciledPayments: (filters: RecordParams = {}, signal?: AbortSignal) =>
    getPage<UnreconciledPayment>(
      ENDPOINTURL.unreconciledPayments,
      recordParams(filters),
      signal,
    ),
  allReconciliations: (
    params: OverviewPeriod & { outcome?: string },
    signal: AbortSignal,
  ) => list<Check>(ENDPOINTURL.reconciliations, signal, params),
  allMerchants: (signal: AbortSignal) =>
    list<Merchant>(ENDPOINTURL.merchants, signal),
  merchants: (filters: MerchantParams = {}, signal?: AbortSignal) => {
    const params = recordParams(filters);
    if (filters.search?.trim()) params.append("search", filters.search.trim());
    if (filters.status) params.append("status", filters.status);
    return getPage<Merchant>(ENDPOINTURL.merchants, params, signal);
  },
  merchant: async (id: string, signal?: AbortSignal) => {
    const { data } = await api.get<{ data: Merchant }>(
      ENDPOINTURL.merchant(id),
      { signal },
    );
    return data.data;
  },
  merchantMembers: (
    id: string,
    filters: PaginationParams = {},
    signal?: AbortSignal,
  ) =>
    getPage<MerchantMember>(
      ENDPOINTURL.merchantMembers(id),
      recordParams(filters),
      signal,
    ),
  merchantTransactions: (
    id: string,
    filters: MerchantTransactionParams = {},
    signal?: AbortSignal,
  ) => {
    const params = transactionParams(filters);
    return getPage<MerchantTransaction>(
      ENDPOINTURL.merchantTransactions(id),
      params,
      signal,
    );
  },
  merchantRouting: async (id: string, signal?: AbortSignal) => {
    const { data } = await api.get<{ data: MerchantRouting[] }>(
      ENDPOINTURL.merchantRouting(id),
      { signal },
    );
    return data.data;
  },
  suspendMerchant: (id: string) =>
    updateStatus(ENDPOINTURL.suspendMerchant(id)),
  reactivateMerchant: (id: string) =>
    updateStatus(ENDPOINTURL.reactivateMerchant(id)),
  updateMerchantRouting: async ({
    merchantId,
    providerId,
    priority,
  }: UpdateMerchantRouting) => {
    if (!Number.isInteger(priority) || priority < 1 || priority > 1000)
      throw new RangeError("Priority must be an integer from 1 to 1000.");
    const { data } = await api.patch<{ data: MerchantPriority }>(
      ENDPOINTURL.updateMerchantRouting(merchantId, providerId),
      { priority },
    );
    return data.data;
  },
  user: async (id: string, signal: AbortSignal) => {
    const { data } = await api.get<{ data: MerchantUser }>(
      ENDPOINTURL.user(id),
      { signal },
    );
    return data.data;
  },
  updateUserStatus: async ({
    id,
    isSuspended,
  }: Pick<MerchantUser, "id" | "isSuspended">) => {
    const { data } = await api.patch<{
      data: Pick<MerchantUser, "id" | "isSuspended">;
    }>(
      isSuspended
        ? ENDPOINTURL.suspendUser(id)
        : ENDPOINTURL.reactivateUser(id),
    );
    return data.data;
  },
  users: (signal: AbortSignal) => list<Owner>(ENDPOINTURL.users, signal),
  providers: async (
    { merchantId, from, to }: ProviderParams = {},
    signal?: AbortSignal,
  ) => {
    const params = new URLSearchParams();
    if (merchantId) params.append("merchantId", merchantId);
    if (from) params.append("from", from);
    if (to) params.append("to", to);
    const { data } = await api.get<{ data: Provider[] }>(
      ENDPOINTURL.providers,
      { signal, params },
    );
    return data.data;
  },
  customer: async (id: string, signal?: AbortSignal) => {
    const { data } = await api.get<{ data: CustomerDetails }>(
      ENDPOINTURL.customer(id),
      { signal },
    );
    return data.data;
  },
  customers: async (filters: CustomerParams = {}, signal?: AbortSignal) => {
    const { data } = await api.get<PaginatedResponse<Customer>>(
      ENDPOINTURL.customers,
      { params: recordParams(filters), signal },
    );
    return data;
  },
  auditLogs: async (filters: RecordParams = {}, signal?: AbortSignal) => {
    const { data } = await api.get<PaginatedResponse<AuditLog>>(
      ENDPOINTURL.auditLogs,
      { params: recordParams(filters), signal },
    );
    return data;
  },
  auditLog: async (id: string, signal?: AbortSignal) => {
    const { data } = await api.get<{ data: AuditLog }>(
      ENDPOINTURL.auditLog(id),
      { signal },
    );
    return data.data;
  },
};
