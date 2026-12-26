import type { RecordParams } from "@/lib/interface/pagination-interface";
import type { Payment } from "@/lib/interface/payment-interface";

export const outcomes = [
  "matched",
  "mismatch",
  "pending",
  "unavailable",
  "missing_attempt",
] as const;
export type Outcome = (typeof outcomes)[number];
export interface ReconciliationParams extends RecordParams {
  outcome?: Outcome;
}
export interface Reconciliation {
  id: string;
  merchantId: string;
  paymentId: string;
  gateway: string;
  paymentStatus: string;
  outcome: Outcome;
  expectedAmount: string;
  expectedCurrency: string;
  gatewayAmount: string | null;
  gatewayCurrency: string | null;
  createdAt: string;
}
export interface ReconciliationDetails extends Reconciliation {
  checkedById: string | null;
  attemptReference: string | null;
  attemptStatus: string | null;
  gatewayStatus: string | null;
  reason: string | null;
}
export type UnreconciledPayment = Pick<
  Payment,
  | "id"
  | "merchantId"
  | "reference"
  | "status"
  | "amount"
  | "currency"
  | "createdAt"
>;
