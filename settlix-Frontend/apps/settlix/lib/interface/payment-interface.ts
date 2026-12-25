import type { RecordParams } from "@/lib/interface/pagination-interface";

export type TransactionStatus =
  | "created"
  | "pending"
  | "processing"
  | "success"
  | "failed"
  | "cancelled"
  | "expired"
  | "reversed";

export interface PaymentParams extends RecordParams {
  status?: TransactionStatus;
  reference?: string;
}

export interface Payment {
  id: string;
  merchantId: string;
  customerId: string;
  reference: string;
  amount: string;
  currency: string;
  status: TransactionStatus;
  paymentGateway: string;
  paidAt: string | null;
  createdAt: string;
}

export interface PaymentDetails extends Payment {
  PaymentMethod: string | null;
  expiresAt: string | null;
}

export type AttemptStatus =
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

export interface PaymentAttemptParams extends RecordParams {
  status?: AttemptStatus;
  gateway?: "paystack" | "flutterwave" | "monnify";
}

export interface PaymentAttempt {
  id: string;
  merchantId: string;
  paymentId: string;
  attemptNumber: number;
  paymentGateway: string;
  paymentMethod: string | null;
  providerReference: string | null;
  reference: string;
  status: AttemptStatus;
  failureCode: string | null;
  completedAt: string | null;
  createdAt: string;
}
