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
