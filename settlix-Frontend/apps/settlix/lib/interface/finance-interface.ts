interface FinanceRecord {
  id: string;
  merchantId: string;
  currency: string;
  gateway: string;
  createdAt: string;
}
export interface Settlement extends FinanceRecord {
  reference: string;
  grossAmount: string;
  feeAmount: string;
  netAmount: string;
  status: "pending" | "reported_received" | "discrepancy";
}
export interface SettlementDetails extends Settlement {
  createdById: string;
  receivedAmount: string | null;
  reportedAt: string | null;
  reportedById: string | null;
}
export interface Refund extends FinanceRecord {
  paymentId: string;
  requestedById: string;
  amount: string;
  status: "submitting" | "pending" | "processed" | "failed" | "unknown";
}
export interface RefundDetails extends Refund {
  reason: string;
  attemptReference: string;
  transactionReference: string | null;
  providerRefundId: string | null;
  updatedAt: string;
}
