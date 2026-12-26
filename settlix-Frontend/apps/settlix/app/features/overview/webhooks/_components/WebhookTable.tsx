import { RotateCw } from "lucide-react";
import {
  RecordTable,
  dateTime,
} from "@/app/features/overview/_components/RecordView";
import type { WebhookTableProps } from "@/lib/interface/webhook-interface";
import useRetryWebhook from "@/lib/hook/useRetryWebhook";
import useRoleBased from "@/lib/hook/useRoleBased";

export default function WebhookTable({
  jobs,
  state,
  loading,
  error,
  refresh,
}: WebhookTableProps) {
  const retry = useRetryWebhook();
  const { canAccess } = useRoleBased();
  const canRetry = canAccess("webhooks.retry");
  const columns = ["Reference", "Gateway", "Job ID", "Attempts", "Received"];
  if (state === "failed" && canRetry) columns.push("Action");
  return (
    <RecordTable
      loading={loading}
      error={error}
      retry={refresh}
      columns={columns}
      rows={jobs.map((job) => ({
        id: job.id,
        cells: [
          job.reference,
          job.gateway,
          job.id,
          job.attempts,
          dateTime(job.receivedAt),
          ...(state === "failed" && canRetry
            ? [
                <button
                  key={job.id}
                  type="button"
                  disabled={retry.isPending}
                  aria-label={"Retry webhook " + job.reference}
                  onClick={() => retry.mutate(job.id)}
                  className="flex cursor-pointer items-center gap-2 rounded-lg border border-border px-3 py-1.5 text-sm font-medium text-primary hover:bg-accent disabled:cursor-default disabled:opacity-60"
                >
                  <RotateCw size={14} />
                  {retry.isPending && retry.variables === job.id
                    ? "Queuing…"
                    : "Retry"}
                </button>,
              ]
            : []),
        ],
      }))}
    />
  );
}
