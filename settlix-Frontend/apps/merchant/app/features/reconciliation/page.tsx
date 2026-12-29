"use client";

import { useState, type FormEvent } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { ReconciliationPageSkeleton } from "@/components/ui/ReconciliationSkeletons";
import { getApiErrorMessage } from "@/lib/api";
import { useActiveMerchant } from "@/lib/hooks/useActiveMerchant";
import { useReconcilePayment, useReconciliations } from "@/lib/hooks/useReconciliations";
import type { ReconciliationOutcome } from "@/lib/interfaces/merchant-interface";

const pageSize = 20;
const outcomes: ReconciliationOutcome[] = [
  "matched",
  "mismatch",
  "pending",
  "unavailable",
  "missing_attempt",
];

function formatDate(value?: string) {
  if (!value) return "—";
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? "—"
    : date.toLocaleString("en-GB", { dateStyle: "medium", timeStyle: "short" });
}

export default function ReconciliationPage() {
  const { merchantId } = useActiveMerchant();
  const [page, setPage] = useState(1);
  const [paymentId, setPaymentId] = useState("");
  const [outcome, setOutcome] = useState<ReconciliationOutcome | "">("");
  const [filters, setFilters] = useState<{ paymentId?: string; outcome?: ReconciliationOutcome }>({});
  const reconciliations = useReconciliations({ page, limit: pageSize, ...filters });
  const reconcile = useReconcilePayment(merchantId);
  const pagination = reconciliations.data?.pagination;

  function applyFilters(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPage(1);
    setFilters({
      paymentId: paymentId.trim() || undefined,
      outcome: outcome || undefined,
    });
  }

  function runCheck(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const values = new FormData(event.currentTarget);
    const id = String(values.get("paymentId")).trim();
    if (!id) return;
    reconcile.mutate(id);
    event.currentTarget.reset();
  }

  if (reconciliations.isPending && merchantId) {
    return <ReconciliationPageSkeleton />;
  }

  return (
    <div className="page-layout">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="page-title">Reconciliation</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Compare payments with gateway records and review saved check results.
          </p>
        </div>
        <button
          type="button"
          disabled={!merchantId || reconciliations.isFetching}
          onClick={() => void reconciliations.refetch()}
          className="h-9 cursor-pointer rounded-lg border border-border bg-card px-3 text-sm font-medium hover:bg-muted disabled:cursor-wait disabled:opacity-60"
        >
          {reconciliations.isFetching ? "Refreshing…" : "Refresh"}
        </button>
      </div>

      {!merchantId ? (
        <section className="rounded-xl border border-border bg-card px-4 py-10 text-center text-sm text-muted-foreground shadow-xs">
          Select a merchant from the sidebar to view reconciliations.
        </section>
      ) : (
        <>
          <section className="rounded-xl border border-border bg-card p-4 shadow-xs">
            <h2 className="font-semibold">Run a reconciliation check</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Checks the payment against its gateway and saves the result. It does not change payment status.
            </p>
            <form onSubmit={runCheck} className="mt-4 flex flex-col gap-3 sm:flex-row">
              <input
                name="paymentId"
                required
                placeholder="Payment ID"
                aria-label="Payment ID to reconcile"
                className="h-10 min-w-0 flex-1 rounded-lg border border-input bg-background px-3 text-sm outline-none focus:border-primary focus:ring-3 focus:ring-ring/10"
              />
              <button
                type="submit"
                disabled={reconcile.isPending}
                className="h-10 cursor-pointer rounded-lg bg-primary px-4 text-sm font-semibold text-primary-foreground hover:bg-primary-hover disabled:cursor-wait disabled:opacity-60"
              >
                {reconcile.isPending ? "Checking…" : "Check payment"}
              </button>
            </form>
            {reconcile.error && <p role="alert" className="mt-3 text-sm text-destructive">{getApiErrorMessage(reconcile.error)}</p>}
          </section>

          <form onSubmit={applyFilters} className="flex flex-col gap-3 rounded-xl border border-border bg-card p-4 shadow-xs sm:flex-row">
            <input
              value={paymentId}
              onChange={(event) => setPaymentId(event.target.value)}
              placeholder="Filter by payment ID"
              aria-label="Filter by payment ID"
              className="h-10 min-w-0 flex-1 rounded-lg border border-input bg-background px-3 text-sm outline-none focus:border-primary focus:ring-3 focus:ring-ring/10"
            />
            <select
              value={outcome}
              onChange={(event) => setOutcome(event.target.value as ReconciliationOutcome | "")}
              aria-label="Filter by outcome"
              className="h-10 rounded-lg border border-input bg-background px-3 text-sm outline-none focus:border-primary focus:ring-3 focus:ring-ring/10"
            >
              <option value="">All outcomes</option>
              {outcomes.map((item) => <option key={item} value={item}>{item.replaceAll("_", " ")}</option>)}
            </select>
            <button type="submit" className="h-10 cursor-pointer rounded-lg border border-border px-4 text-sm font-medium hover:bg-muted">Apply filters</button>
          </form>

          <section className="overflow-hidden rounded-xl border border-border bg-card shadow-xs">
            {reconciliations.error ? (
              <div className="px-4 py-10 text-center">
                <p role="alert" className="text-sm text-destructive">{getApiErrorMessage(reconciliations.error)}</p>
                <button type="button" onClick={() => void reconciliations.refetch()} className="mt-2 cursor-pointer text-sm font-medium text-primary hover:underline">Try again</button>
              </div>
            ) : (
              <>
                <Table aria-label="Merchant reconciliations" aria-busy={reconciliations.isFetching}>
                  <TableHeader className="bg-muted">
                    <TableRow>
                      <TableHead>Payment ID</TableHead>
                      <TableHead>Outcome</TableHead>
                      <TableHead>Gateway</TableHead>
                      <TableHead>Checked at</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {reconciliations.isFetching && reconciliations.data ? (
                      Array.from({ length: 3 }, (_, index) => <TableRow key={index}><TableCell colSpan={4} className="py-5 text-muted-foreground">Updating reconciliation results…</TableCell></TableRow>)
                    ) : reconciliations.data?.data.length ? (
                      reconciliations.data.data.map((record, index) => (
                        <TableRow key={record.id ?? `${record.paymentId}-${index}`}>
                          <TableCell className="max-w-72 truncate font-mono text-xs" title={record.paymentId}>{record.paymentId}</TableCell>
                          <TableCell><span className="capitalize">{record.outcome.replaceAll("_", " ")}</span></TableCell>
                          <TableCell className="capitalize">{record.gateway || "—"}</TableCell>
                          <TableCell>{formatDate(record.checkedAt ?? record.createdAt)}</TableCell>
                        </TableRow>
                      ))
                    ) : (
                      <TableRow><TableCell colSpan={4} className="py-10 text-center text-muted-foreground">No reconciliation results found.</TableCell></TableRow>
                    )}
                  </TableBody>
                </Table>
                {pagination && (
                  <div className="flex items-center justify-between border-t border-border px-4 py-3 text-sm">
                    <p className="text-muted-foreground">{pagination.total} {pagination.total === 1 ? "result" : "results"}</p>
                    <div className="flex items-center gap-3">
                      <span className="text-muted-foreground">Page {pagination.page} of {Math.max(pagination.totalPages, 1)}</span>
                      <button type="button" disabled={page <= 1 || reconciliations.isFetching} onClick={() => setPage((current) => Math.max(1, current - 1))} className="h-8 rounded-md border border-border px-2.5 font-medium hover:bg-muted disabled:cursor-not-allowed disabled:opacity-50">Previous</button>
                      <button type="button" disabled={page >= pagination.totalPages || reconciliations.isFetching} onClick={() => setPage((current) => current + 1)} className="h-8 rounded-md border border-border px-2.5 font-medium hover:bg-muted disabled:cursor-not-allowed disabled:opacity-50">Next</button>
                    </div>
                  </div>
                )}
              </>
            )}
          </section>
        </>
      )}
    </div>
  );
}
