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
  createdAt: string;
}

export interface CustomerDetails extends Customer {
  phone: string | null;
}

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
  createdAt?: string;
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
