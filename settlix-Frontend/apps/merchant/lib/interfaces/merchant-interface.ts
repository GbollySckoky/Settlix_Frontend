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
