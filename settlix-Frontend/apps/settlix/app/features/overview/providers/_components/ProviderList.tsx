"use client";
import { RefreshCw } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { PrivateRoutes } from "@/lib/constants/route";
import useProviders from "@/lib/hook/useProviders";
import useRecordFilters from "@/lib/hook/useRecordFilters";
import { rate, gatewayName } from "@/app/features/overview/metrics";
import RecordFilters from "@/app/features/overview/_components/RecordFilters";
import {
  RecordTable,
  dateTime,
} from "@/app/features/overview/_components/RecordView";
import MerchantRouting from "@/app/features/overview/providers/_components/MerchantRouting";

export default function ProviderList() {
  const {
    filters: { merchantId, from, to },
  } = useRecordFilters(PrivateRoutes.providers);
  const { data, isPending, error, refetch, isFetching } = useProviders({
    merchantId,
    from,
    to,
  });
  return (
    <>
      <Card className="gap-5 border-border shadow-xs">
        <RecordFilters route={PrivateRoutes.providers} />
        <div className="flex items-center justify-between px-5">
          <h2 className="section-title">Gateway performance</h2>
          <button
            className="flex cursor-pointer items-center gap-2 text-sm font-medium text-primary disabled:opacity-50"
            disabled={isFetching}
            onClick={() => void refetch()}
          >
            <RefreshCw
              size={15}
              className={isFetching ? "motion-safe:animate-spin" : ""}
            />
            Refresh
          </button>
        </div>
        <RecordTable
          columns={[
            "Provider",
            "Attempts",
            "Successful",
            "Failed",
            "Success rate",
            "Last attempt",
          ]}
          loading={isPending}
          error={error}
          retry={() => void refetch()}
          rows={(data ?? []).map((p) => ({
            id: p.gateway,
            cells: [
              <strong key="name">{gatewayName(p.gateway)}</strong>,
              p.attempts.toLocaleString(),
              p.successful.toLocaleString(),
              p.failed.toLocaleString(),
              p.attempts ? (
                <div key="rate" className="flex items-center gap-3">
                  <Progress
                    className="w-24"
                    aria-label={p.gateway + " success rate"}
                    value={(100 * p.successful) / p.attempts}
                  />
                  {rate(p.successful, p.attempts)}
                </div>
              ) : (
                "—"
              ),
              dateTime(p.lastAttemptAt),
            ],
          }))}
        />
      </Card>
      {merchantId ? (
        <MerchantRouting key={merchantId} merchantId={merchantId} />
      ) : (
        <p className="text-sm text-muted-foreground">
          Filter by merchant ID to view provider routing priorities.
        </p>
      )}
    </>
  );
}
