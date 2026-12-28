export type MerchantStatus = "ACTIVE" | "SUSPENDED";

export interface CreateMerchantRequest {
  businessName: string;
  website: string;
  country: string;
}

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
  | "OWNER"
  | "ADMIN"
  | "DEVELOPER"
  | "FINANCE"
  | "VIEWER";

export interface InviteMerchantMemberRequest {
  email: string;
  firstName: string;
  lastName: string;
  role: MerchantMemberRole;
}

export interface InviteMerchantMemberInput extends InviteMerchantMemberRequest {
  merchantId: string;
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

export interface MerchantInvitation extends InviteMerchantMemberRequest {
  id: string;
  merchantId: string;
  expiresAt?: string;
  createdAt?: string;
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
