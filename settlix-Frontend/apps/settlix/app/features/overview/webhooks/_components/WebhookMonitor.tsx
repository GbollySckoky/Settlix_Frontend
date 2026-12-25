"use client";
import { useSearchParams } from "next/navigation";
import { RefreshCw } from "lucide-react";
import { Card } from "@/components/ui/card";
import { PrivateRoutes } from "@/lib/constants/route";
import { webhookStates } from "@/lib/interface/webhook-interface";
import useWebhooks from "@/lib/hook/useWebhooks";
import useRecordFilters from "@/lib/hook/useRecordFilters";
import RecordPagination from "@/app/features/overview/_components/RecordPagination";
import WebhookStates from "@/app/features/overview/webhooks/_components/WebhookStates";
import WebhookTable from "@/app/features/overview/webhooks/_components/WebhookTable";

export default function WebhookMonitor() {
  const selected = useSearchParams().get("state");
  const state = webhookStates.find((key) => key === selected) ?? "failed";
  const {
    filters: { page, limit },
    onPageChange,
  } = useRecordFilters(PrivateRoutes.webhooks);
  const { data, error, isPending, isFetching, refetch } = useWebhooks({
    page,
    limit,
    state,
  });
  const refresh = () => void refetch();
  return (
    <>
      <div className="flex items-center justify-between gap-3">
        <h1 className="text-[27px] font-bold tracking-tight">Webhooks</h1>
        <button
          type="button"
          disabled={isFetching}
          onClick={refresh}
          className="flex cursor-pointer items-center gap-2 rounded-lg border border-border bg-card px-3 py-2 text-sm font-medium text-primary hover:bg-accent disabled:opacity-60"
        >
          <RefreshCw
            size={15}
            className={isFetching ? "motion-safe:animate-spin" : ""}
          />
          Refresh
        </button>
      </div>
      {data?.mode === "inline" ? (
        <Card className="gap-2 border-border px-6 shadow-xs">
          <h2 className="font-semibold">Inline processing</h2>
          <p className="text-sm text-muted-foreground">
            Webhooks are processed immediately. Queue history and retries are
            unavailable in this mode.
          </p>
        </Card>
      ) : (
        <>
          {!error && <WebhookStates state={state} counts={data?.counts} />}
          <Card className="gap-5 border-border shadow-xs">
            <h2 className="px-5 font-semibold first-letter:uppercase">
              {state} jobs
            </h2>
            <WebhookTable
              jobs={data?.data ?? []}
              state={state}
              loading={isPending}
              error={error}
              refresh={refresh}
            />
            {data && !error && (
              <RecordPagination
                {...data.pagination}
                label="jobs"
                onPageChange={onPageChange}
              />
            )}
          </Card>
        </>
      )}
    </>
  );
}
