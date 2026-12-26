import type { RecordParams } from "@/lib/interface/pagination-interface";
export type ProviderParams = Pick<RecordParams, "merchantId" | "from" | "to">;
export interface RoutingProps {
  merchantId: string;
}
export type Provider = {
  gateway: string;
  attempts: number;
  successful: number;
  failed: number;
  lastAttemptAt: string | null;
};
