import type { PaymentParams } from "@/lib/interface/payment-interface";
import type { PaginationParams } from "@/lib/interface/pagination-interface";

export type MerchantStatus = "ACTIVE" | "SUSPENDED";

export interface MerchantParams extends PaginationParams {
  search?: string;
  status?: MerchantStatus;
}

export interface Merchant {
  id: string;
  businessName: string;
  createdById: string;
  status: MerchantStatus;
  country: string;
  website: string;
  createdAt: string;
}

export interface MerchantMember {
  id: string;
  merchantId: string;
  userId: string;
  role: string;
  createdAt: string;
}

export type MerchantTransactionParams = Omit<PaymentParams, "merchantId">;
export type {
  Payment as MerchantTransaction,
  TransactionStatus,
} from "@/lib/interface/payment-interface";

export interface MerchantPriority {
  id: string;
  provider: string;
  priority: number;
}

export interface MerchantRouting extends MerchantPriority {
  isActive: boolean;
  isVerified: boolean;
}

export interface UpdateMerchantRouting {
  merchantId: string;
  providerId: string;
  priority: number;
}

export interface MerchantUser {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  emailVerified: boolean;
  isSuspended: boolean;
  createdAt: string;
}
export interface AccessControlProps {
  kind: "merchant" | "user";
  id: string;
  name: string;
  suspended: boolean;
}
export interface MerchantActivityProps {
  merchant: Merchant;
}
