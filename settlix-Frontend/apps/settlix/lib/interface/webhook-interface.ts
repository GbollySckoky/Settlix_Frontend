import type {
  PaginatedResponse,
  PaginationParams,
} from "@/lib/interface/pagination-interface";

export const webhookStates = [
  "failed",
  "completed",
  "active",
  "delayed",
  "waiting",
] as const;
export type WebhookState = (typeof webhookStates)[number];

export interface WebhookParams extends PaginationParams {
  state?: WebhookState;
}

export interface WebhookJob {
  id: string;
  gateway: string;
  reference: string;
  attempts: number;
  receivedAt: string;
}

export interface WebhookQueue extends PaginatedResponse<WebhookJob> {
  mode: "queued";
  state: WebhookState;
  counts: Record<WebhookState, number>;
}

export type WebhookResponse =
  WebhookQueue | { mode: "inline"; historyAvailable: false };
export interface WebhookRetryResult {
  id: string;
  queued: true;
}

export interface WebhookStatesProps {
  state: WebhookState;
  counts?: WebhookQueue["counts"];
}
export interface WebhookTableProps {
  state: WebhookState;
  jobs: WebhookJob[];
  loading: boolean;
  error: unknown;
  refresh: () => void;
}
