"use client";

import { useState, type FormEvent } from "react";
import { OverviewSkeleton } from "@/components/ui/OverviewSkeleton";
import { getApiErrorMessage } from "@/lib/api";
import { useActiveMerchant } from "@/lib/hooks/useActiveMerchant";
import { useMerchantAnalytics } from "@/lib/hooks/useMerchantAnalytics";
import MerchantAnalyticsTable from "./components/MerchantAnalyticsTable";
import PaymentAttemptsTable from "./components/PaymentAttemptsTable";
import PaymentAttemptHistoryTable from "./components/PaymentAttemptHistoryTable";

export default function OverviewPage() {
  const { merchantId } = useActiveMerchant();
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [range, setRange] = useState<{ from?: string; to?: string }>({});
  const analytics = useMerchantAnalytics(range);

  function applyRange(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setRange({
      from: from ? new Date(from).toISOString() : undefined,
      to: to ? new Date(to).toISOString() : undefined,
    });
  }

  if (merchantId && analytics.isPending) return <OverviewSkeleton />;

  return (
    <div className="page-layout">
      <h1 className="page-title">Overview</h1>
      {!merchantId ? (
        <section className="rounded-xl border border-border bg-card px-4 py-10 text-center text-sm text-muted-foreground shadow-xs">
          Select a merchant from the sidebar to view its analytics.
        </section>
      ) : (
        <>
          <form
            onSubmit={applyRange}
            className="flex flex-col gap-3 rounded-xl border border-border bg-card p-4 shadow-xs sm:flex-row sm:items-end"
          >
            <label className="grid flex-1 gap-1.5 text-xs font-medium text-muted-foreground">
              From
              <input
                type="datetime-local"
                value={from}
                onChange={(event) => setFrom(event.target.value)}
                className="h-10 rounded-lg border border-input bg-background px-3 text-sm text-foreground outline-none focus:border-primary focus:ring-3 focus:ring-ring/10"
              />
            </label>
            <label className="grid flex-1 gap-1.5 text-xs font-medium text-muted-foreground">
              To
              <input
                type="datetime-local"
                value={to}
                onChange={(event) => setTo(event.target.value)}
                className="h-10 rounded-lg border border-input bg-background px-3 text-sm text-foreground outline-none focus:border-primary focus:ring-3 focus:ring-ring/10"
              />
            </label>
            <button
              type="submit"
              className="h-10 cursor-pointer rounded-lg bg-primary px-4 text-sm font-semibold text-primary-foreground hover:bg-primary-hover"
            >
              Apply dates
            </button>
          </form>

          {analytics.error ? (
            <section className="rounded-xl border border-border bg-card px-4 py-8 text-center shadow-xs">
              <p role="alert" className="text-sm text-destructive">
                {getApiErrorMessage(analytics.error)}
              </p>
              <button
                type="button"
                onClick={() => void analytics.refetch()}
                className="mt-2 cursor-pointer text-sm font-medium text-primary hover:underline"
              >
                Try again
              </button>
            </section>
          ) : (
            <MerchantAnalyticsTable
              data={analytics.data ?? []}
              isPending={analytics.isPending}
            />
          )}
          <PaymentAttemptsTable />
          <PaymentAttemptHistoryTable />
        </>
      )}
    </div>
  );
}
