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
import { Skeleton } from "@/components/ui/skeleton";
import { getApiErrorMessage } from "@/lib/api";
import { useMerchantPaymentAttempts } from "@/lib/hooks/usePaymentAttempts";
import type {
  MerchantAttemptStatus,
  MerchantPaymentAttemptFilters,
} from "@/lib/interfaces/merchant-interface";
import PaginationControls from "./PaginationControls";

const statuses: MerchantAttemptStatus[] = [
  "initiated",
  "pending",
  "ongoing",
  "processing",
  "queued",
  "success",
  "failed",
  "declined",
  "abandoned",
  "reversed",
  "unknown",
];
const gateways = ["paystack", "flutterwave", "monnify"] as const;

function formatDate(value?: string | null) {
  if (!value) return "—";
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? "—"
    : date.toLocaleString("en-GB", { dateStyle: "medium", timeStyle: "short" });
}

export default function PaymentAttemptsTable() {
  const [page, setPage] = useState(1);
  const [filters, setFilters] = useState<MerchantPaymentAttemptFilters>({});
  const [status, setStatus] = useState<MerchantAttemptStatus | "">("");
  const [gateway, setGateway] = useState<
    MerchantPaymentAttemptFilters["gateway"] | ""
  >("");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const attempts = useMerchantPaymentAttempts({ page, limit: 20, ...filters });

  function applyFilters(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPage(1);
    setFilters({
      status: status || undefined,
      gateway: gateway || undefined,
      from: from ? new Date(from).toISOString() : undefined,
      to: to ? new Date(to).toISOString() : undefined,
    });
  }

  return (
    <section className="overflow-hidden rounded-xl border border-border bg-card shadow-xs">
      <div className="border-b border-border px-4 py-4 sm:px-5">
        <h2 className="font-semibold">Payment attempts</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Filter attempts by gateway, status, and date.
        </p>
      </div>
      <form
        onSubmit={applyFilters}
        className="grid gap-3 border-b border-border p-4 sm:grid-cols-2 lg:grid-cols-5"
      >
        <select
          aria-label="Filter payment attempts by status"
          value={status}
          onChange={(event) =>
            setStatus(event.target.value as MerchantAttemptStatus | "")
          }
          className="h-10 rounded-lg border border-input bg-background px-3 text-sm"
        >
          <option value="">All statuses</option>
          {statuses.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
        <select
          aria-label="Filter payment attempts by gateway"
          value={gateway}
          onChange={(event) =>
            setGateway(
              event.target.value as
                MerchantPaymentAttemptFilters["gateway"] | "",
            )
          }
          className="h-10 rounded-lg border border-input bg-background px-3 text-sm"
        >
          <option value="">All gateways</option>
          {gateways.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
        <label className="grid gap-1 text-xs text-muted-foreground">
          From
          <input
            aria-label="Attempts from date"
            type="datetime-local"
            value={from}
            onChange={(event) => setFrom(event.target.value)}
            className="h-10 rounded-lg border border-input bg-background px-3 text-sm text-foreground"
          />
        </label>
        <label className="grid gap-1 text-xs text-muted-foreground">
          To
          <input
            aria-label="Attempts to date"
            type="datetime-local"
            value={to}
            onChange={(event) => setTo(event.target.value)}
            className="h-10 rounded-lg border border-input bg-background px-3 text-sm text-foreground"
          />
        </label>
        <button
          type="submit"
          className="h-10 cursor-pointer rounded-lg bg-primary px-4 text-sm font-semibold text-primary-foreground hover:bg-primary-hover"
        >
          Apply filters
        </button>
      </form>
      {attempts.error ? (
        <div className="px-4 py-8 text-center">
          <p role="alert" className="text-sm text-destructive">
            {getApiErrorMessage(attempts.error)}
          </p>
          <button
            type="button"
            onClick={() => void attempts.refetch()}
            className="mt-2 cursor-pointer text-sm font-medium text-primary hover:underline"
          >
            Try again
          </button>
        </div>
      ) : (
        <>
          <Table
            aria-label="Merchant payment attempts"
            aria-busy={attempts.isPending}
          >
            <TableHeader className="bg-muted">
              <TableRow>
                <TableHead>Payment ID</TableHead>
                <TableHead>Gateway</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Reference</TableHead>
                <TableHead>Attempt</TableHead>
                <TableHead>Created</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {attempts.isPending ? (
                Array.from({ length: 4 }, (_, row) => (
                  <TableRow key={row} aria-hidden="true">
                    {Array.from({ length: 6 }, (_, cell) => (
                      <TableCell key={cell}>
                        <Skeleton className="h-4 w-24 max-w-full" />
                      </TableCell>
                    ))}
                  </TableRow>
                ))
              ) : attempts.data?.data.length ? (
                attempts.data.data.map((attempt) => (
                  <TableRow key={attempt.id}>
                    <TableCell
                      className="max-w-48 truncate font-mono text-xs"
                      title={attempt.paymentId}
                    >
                      {attempt.paymentId}
                    </TableCell>
                    <TableCell className="capitalize">
                      {attempt.paymentGateway}
                    </TableCell>
                    <TableCell className="capitalize">
                      {attempt.status}
                    </TableCell>
                    <TableCell
                      className="max-w-48 truncate font-mono text-xs"
                      title={attempt.reference}
                    >
                      {attempt.reference}
                    </TableCell>
                    <TableCell>{attempt.attemptNumber}</TableCell>
                    <TableCell>{formatDate(attempt.createdAt)}</TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell
                    colSpan={6}
                    className="py-8 text-center text-muted-foreground"
                  >
                    No payment attempts found.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
          {attempts.data?.pagination && (
            <PaginationControls
              page={attempts.data.pagination.page}
              totalPages={attempts.data.pagination.totalPages}
              total={attempts.data.pagination.total}
              itemLabel="attempts"
              disabled={attempts.isFetching}
              onPageChange={setPage}
            />
          )}
        </>
      )}
    </section>
  );
}
