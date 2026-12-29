"use client";

import { useState, type FormEvent } from "react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { OverviewSkeleton } from "@/components/ui/OverviewSkeleton";
import { getApiErrorMessage } from "@/lib/api";
import { useActiveMerchant } from "@/lib/hooks/useActiveMerchant";
import { useMerchantAnalytics } from "@/lib/hooks/useMerchantAnalytics";

function currencyVolume(amount: string | number, currency: string) {
  const value = Number(amount);
  if (!Number.isFinite(value)) return String(amount);
  try {
    return new Intl.NumberFormat("en-NG", {
      style: "currency",
      currency,
      maximumFractionDigits: 2,
    }).format(value);
  } catch {
    return `${currency} ${value.toLocaleString("en-NG", { maximumFractionDigits: 2 })}`;
  }
}

function statusCounts(row: Record<string, unknown>) {
  const grouped = row.statusCounts ?? row.countsByStatus ?? row.counts;
  if (grouped && typeof grouped === "object" && !Array.isArray(grouped)) {
    return Object.entries(grouped as Record<string, unknown>)
      .filter((entry): entry is [string, number] => typeof entry[1] === "number")
      .sort(([a], [b]) => a.localeCompare(b));
  }
  const excluded = new Set(["currency", "grossVolume", "transactions", "total", "customers"]);
  return Object.entries(row)
    .filter(([key, value]): value is number => !excluded.has(key) && typeof value === "number")
    .sort(([a], [b]) => a.localeCompare(b));
}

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
          <form onSubmit={applyRange} className="flex flex-col gap-3 rounded-xl border border-border bg-card p-4 shadow-xs sm:flex-row sm:items-end">
            <label className="grid flex-1 gap-1.5 text-xs font-medium text-muted-foreground">
              From
              <input type="datetime-local" value={from} onChange={(event) => setFrom(event.target.value)} className="h-10 rounded-lg border border-input bg-background px-3 text-sm text-foreground outline-none focus:border-primary focus:ring-3 focus:ring-ring/10" />
            </label>
            <label className="grid flex-1 gap-1.5 text-xs font-medium text-muted-foreground">
              To
              <input type="datetime-local" value={to} onChange={(event) => setTo(event.target.value)} className="h-10 rounded-lg border border-input bg-background px-3 text-sm text-foreground outline-none focus:border-primary focus:ring-3 focus:ring-ring/10" />
            </label>
            <button type="submit" className="h-10 cursor-pointer rounded-lg bg-primary px-4 text-sm font-semibold text-primary-foreground hover:bg-primary-hover">Apply dates</button>
          </form>

          <section className="overflow-hidden rounded-xl border border-border bg-card shadow-xs">
            {analytics.error ? (
              <div className="px-4 py-10 text-center">
                <p role="alert" className="text-sm text-destructive">{getApiErrorMessage(analytics.error)}</p>
                <button type="button" onClick={() => void analytics.refetch()} className="mt-2 cursor-pointer text-sm font-medium text-primary hover:underline">Try again</button>
              </div>
            ) : (
              <Table aria-label="Merchant payment analytics" aria-busy={analytics.isFetching}>
                <TableHeader className="bg-muted">
                  <TableRow>
                    <TableHead>Currency</TableHead>
                    <TableHead>Gross volume</TableHead>
                    <TableHead>Payment counts by status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {analytics.data?.length ? analytics.data.map((row, index) => {
                    const counts = statusCounts(row as Record<string, unknown>);
                    return (
                      <TableRow key={`${row.currency}-${index}`}>
                        <TableCell className="font-semibold">{row.currency}</TableCell>
                        <TableCell className="font-medium tabular-nums">{currencyVolume(row.grossVolume, row.currency)}</TableCell>
                        <TableCell className="whitespace-normal">
                          {counts.length ? (
                            <div className="flex flex-wrap gap-2">
                              {counts.map(([status, count]) => (
                                <span key={status} className="rounded-md bg-muted px-2 py-1 text-xs capitalize tabular-nums">
                                  {status.replaceAll("_", " ")}: {count.toLocaleString()}
                                </span>
                              ))}
                            </div>
                          ) : "—"}
                        </TableCell>
                      </TableRow>
                    );
                  }) : (
                    <TableRow><TableCell colSpan={3} className="py-10 text-center text-muted-foreground">No payment analytics found for this period.</TableCell></TableRow>
                  )}
                </TableBody>
              </Table>
            )}
          </section>
        </>
      )}
    </div>
  );
}
