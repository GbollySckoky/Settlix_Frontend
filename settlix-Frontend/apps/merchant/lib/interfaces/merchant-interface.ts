export type MerchantStatus = "ACTIVE" | "SUSPENDED";

export interface CreateMerchantRequest {
  businessName: string;
  website: string;
  country: string;
}

export type UpdateMerchantRequest = CreateMerchantRequest;

export interface Merchant {
  id: string;
  businessName: string;
  website: string;
  country: string;
  status?: MerchantStatus;
  createdById?: string;
  createdAt?: string;
}

export type MerchantMemberRole =
  "OWNER" | "ADMIN" | "DEVELOPER" | "FINANCE" | "VIEWER";

export interface InviteMerchantMemberRequest {
  email: string;
  firstName: string;
  lastName: string;
  role: MerchantMemberRole;
}

export interface InviteMerchantMemberInput extends InviteMerchantMemberRequest {
  merchantId: string;
}

export interface UpdateMerchantMemberRoleRequest {
  merchantId: string;
  memberId: string;
  role: Exclude<MerchantMemberRole, "OWNER">;
}

export interface MerchantMember {
  id: string;
  merchantId: string;
  userId?: string;
  email?: string;
  firstName?: string;
  lastName?: string;
  role: MerchantMemberRole | number;
  createdAt?: string;
}

export interface MerchantMe {
  merchantId?: string;
  userId?: string;
  role: MerchantMemberRole | number;
}

export interface CreateCheckoutSessionRequest {
  amount: number;
  currency: string;
  reference: string;
  idempotencyKey: string;
  metadata?: Record<string, unknown>;
}

export interface CheckoutSessionResponse {
  id?: string;
  checkoutUrl?: string;
  checkoutSessionUrl?: string;
  checkoutLink?: string;
  url?: string;
  token?: string;
  guestToken?: string;
  checkoutToken?: string;
  expiresAt?: string;
  [key: string]: unknown;
}

export type MerchantApiKeyEnvironment = "TEST" | "LIVE";

export interface MerchantApiKey {
  id: string;
  name: string;
  environment: MerchantApiKeyEnvironment;
  keyPrefix?: string;
  createdAt: string;
  expiresAt: string | null;
}

export interface CreateMerchantApiKeyRequest {
  name: string;
  environment: MerchantApiKeyEnvironment;
  expiresAt: string;
}

export interface CreateMerchantApiKeyResponse extends MerchantApiKey {
  secret?: string;
  key?: string;
}

export interface MerchantAnalyticsCurrency {
  currency: string;
  grossVolume: string | number;
  statusCounts?: Record<string, number>;
  countsByStatus?: Record<string, number>;
  counts?: Record<string, number>;
  [status: string]: unknown;
}

export interface MerchantAnalyticsFilters {
  from?: string;
  to?: string;
}

export interface MerchantAnalyticsResponse {
  data:
    MerchantAnalyticsCurrency[] | { byCurrency?: MerchantAnalyticsCurrency[] };
}

export type MerchantAttemptStatus =
  | "initiated"
  | "pending"
  | "ongoing"
  | "processing"
  | "queued"
  | "success"
  | "failed"
  | "declined"
  | "abandoned"
  | "reversed"
  | "unknown";

export interface MerchantPaymentAttempt {
  id: string;
  merchantId: string;
  paymentId: string;
  attemptNumber: number;
  paymentGateway: string;
  paymentMethod: string | null;
  providerReference: string | null;
  reference: string;
  status: MerchantAttemptStatus;
  failureCode: string | null;
  completedAt: string | null;
  createdAt: string;
}

export interface MerchantPaymentAttemptFilters {
  page?: number;
  limit?: number;
  status?: MerchantAttemptStatus;
  gateway?: "paystack" | "flutterwave" | "monnify";
  from?: string;
  to?: string;
}

export interface MerchantPaymentAttemptsResponse {
  data: MerchantPaymentAttempt[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export interface MerchantPayment {
  id: string;
  merchantId: string;
  customerId: string | null;
  reference: string;
  status: MerchantAttemptStatus;
  amount: string;
  currency: string;
  paymentGateway: string;
  paymentMethod: string | null;
  metadata?: Record<string, unknown> | null;
  paidAt: string | null;
  expiresAt: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface MerchantPaymentsResponse {
  success?: boolean;
  data: MerchantPayment[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export type MerchantSettlementStatus =
  "pending" | "reported_received" | "discrepancy";

export interface MerchantSettlement {
  id: string;
  merchantId: string;
  reference: string;
  currency: string;
  gateway: string;
  grossAmount: string;
  feeAmount: string;
  netAmount: string;
  receivedAmount: string | null;
  status: MerchantSettlementStatus;
  createdAt: string;
  reportedAt?: string | null;
  reportedById?: string | null;
  createdById?: string;
}

export interface MerchantSettlementPayment {
  id: string;
  reference?: string;
  amount?: string | number;
  currency?: string;
  status?: string;
}

export interface MerchantSettlementDetails extends MerchantSettlement {
  payments?: MerchantSettlementPayment[];
}

export interface MerchantSettlementsResponse {
  data: MerchantSettlement[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export interface CreateMerchantSettlementRequest {
  reference: string;
  paymentIds: string[];
  feeAmount: string;
}

export interface ReportMerchantSettlementReceiptRequest {
  receivedAmount: string;
}

export type MerchantRefundStatus =
  "submitting" | "pending" | "processed" | "failed" | "unknown";

export interface MerchantRefund {
  id: string;
  merchantId: string;
  paymentId: string;
  requestedById: string;
  amount: string;
  currency?: string;
  gateway?: string;
  status: MerchantRefundStatus;
  createdAt: string;
}

export interface MerchantRefundDetails extends MerchantRefund {
  reason: string;
  attemptReference: string;
  transactionReference: string | null;
  providerRefundId: string | null;
  updatedAt: string;
}

export interface MerchantRefundsResponse {
  data: MerchantRefund[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export interface CreateMerchantRefundRequest {
  paymentId: string;
  amount: string;
  reason: string;
  idempotencyKey: string;
}

export interface MerchantInvitation extends InviteMerchantMemberRequest {
  id: string;
  merchantId: string;
  expiresAt?: string;
  createdAt?: string;
}

export interface MerchantInvitationsResponse {
  data: MerchantInvitation[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export interface AcceptMerchantInvitationRequest {
  token: string;
}

export interface MerchantApiResponse<T> {
  data: T;
  message?: string;
}

export interface MerchantListResponse {
  data: Merchant[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export interface MerchantMembersResponse {
  data: MerchantMember[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export interface AuditLog {
  id: string;
  merchantId: string;
  action: string;
  actorType: string;
  actorId: string | null;
  resourceId: string;
  previous: string | null;
  current: string | null;
  createdAt: string;
}

export interface AuditLogFilters {
  page?: number;
  limit?: number;
  action?: string;
  actorId?: string;
  resourceId?: string;
  from?: string;
  to?: string;
}

export interface AuditLogsResponse {
  data: AuditLog[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export type ReconciliationOutcome =
  "matched" | "mismatch" | "pending" | "unavailable" | "missing_attempt";

export interface ReconciliationRecord {
  id?: string;
  merchantId?: string;
  paymentId: string;
  outcome: ReconciliationOutcome | string;
  data?: unknown;
  gateway?: string | null;
  checkedAt?: string;
  createdAt?: string;
}

export interface ReconciliationFilters {
  page?: number;
  limit?: number;
  paymentId?: string;
  outcome?: ReconciliationOutcome | "";
}

export interface ReconciliationsResponse {
  data: ReconciliationRecord[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export interface Customer {
  id: string;
  merchantId: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string | null;
  createdAt: string;
  updatedAt: string;
}

export type CustomerDetails = Customer;

export interface CustomerFilters {
  page?: number;
  limit?: number;
  email?: string;
  phone?: string;
  search?: string;
  createdFrom?: string;
  createdTo?: string;
}

export interface CustomersResponse {
  success?: boolean;
  data: Customer[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export interface MerchantProvider {
  id: string;
  merchantId: string;
  provider: string;
  isActive: boolean;
  isVerified: boolean;
  createdAt?: string;
}

export interface MerchantRoutingProvider extends MerchantProvider {
  priority: number;
}

export interface UpdateMerchantRoutingRequest {
  merchantId: string;
  providerId: string;
  priority: number;
}

export interface MerchantProvidersResponse {
  data: MerchantProvider[];
}

export interface RegisterProviderRequest {
  provider: string;
}

export interface UpdateProviderStatusRequest {
  merchantId: string;
  id: string;
  isActive: boolean;
}

export interface VerifyMerchantProviderRequest {
  merchantId: string;
  id: string;
}

export type LedgerView = "accounts" | "entries" | "journals";

interface LedgerRecord {
  id: string;
  merchantId: string;
  createdAt: string;
}

export interface LedgerAccount extends LedgerRecord {
  merchantProviderId: string | null;
  name: string;
  code: string;
  type: string;
  currency: string;
  isActive: boolean;
}

export interface LedgerEntry extends LedgerRecord {
  journalEntryId: string;
  ledgerAccountId: string;
  amount: string;
  direction: string;
  description: string | null;
}

export interface LedgerJournal extends LedgerRecord {
  paymentId: string | null;
  reference: string;
  type: string;
  currency: string;
  description: string;
}

export interface LedgerFilters {
  page?: number;
  limit?: number;
  from?: string;
  to?: string;
}

export interface LedgerListResponse<T> {
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export interface CreateLedgerAccountRequest {
  name: string;
  code: string;
  type: string;
  currency: string;
  merchantProviderId?: string | null;
}
