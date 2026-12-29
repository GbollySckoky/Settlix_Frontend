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
import { useMerchantPaymentAttemptHistory } from "@/lib/hooks/usePaymentAttempts";
import PaginationControls from "./PaginationControls";

function formatDate(value?: string | null) {
  if (!value) return "—";
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? "—"
    : date.toLocaleString("en-GB", { dateStyle: "medium", timeStyle: "short" });
}

export default function PaymentAttemptHistoryTable() {
  const [inputPaymentId, setInputPaymentId] = useState("");
  const [paymentId, setPaymentId] = useState("");
  const [page, setPage] = useState(1);
  const attempts = useMerchantPaymentAttemptHistory(paymentId, page, 20);

  function search(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPage(1);
    setPaymentId(inputPaymentId.trim());
  }

  return (
    <section className="overflow-hidden rounded-xl border border-border bg-card shadow-xs">
      <div className="border-b border-border px-4 py-4 sm:px-5">
        <h2 className="font-semibold">Payment attempt history</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Enter a payment ID to inspect its attempts.
        </p>
        <form
          onSubmit={search}
          className="mt-4 flex flex-col gap-3 sm:flex-row"
        >
          <input
            required
            value={inputPaymentId}
            onChange={(event) => setInputPaymentId(event.target.value)}
            placeholder="Payment ID"
            aria-label="Payment ID for attempt history"
            className="h-10 min-w-0 flex-1 rounded-lg border border-input bg-background px-3 text-sm outline-none focus:border-primary focus:ring-3 focus:ring-ring/10"
          />
          <button
            type="submit"
            className="h-10 cursor-pointer rounded-lg border border-border px-4 text-sm font-semibold hover:bg-muted"
          >
            View history
          </button>
        </form>
      </div>
      {!paymentId ? (
        <p className="px-4 py-8 text-center text-sm text-muted-foreground">
          Enter a payment ID to load its attempt history.
        </p>
      ) : attempts.error ? (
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
            aria-label={`Payment attempt history for ${paymentId}`}
            aria-busy={attempts.isPending}
          >
            <TableHeader className="bg-muted">
              <TableRow>
                <TableHead>Attempt</TableHead>
                <TableHead>Gateway</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Provider reference</TableHead>
                <TableHead>Started</TableHead>
                <TableHead>Completed</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {attempts.isPending ? (
                Array.from({ length: 3 }, (_, row) => (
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
                    <TableCell>{attempt.attemptNumber}</TableCell>
                    <TableCell className="capitalize">
                      {attempt.paymentGateway}
                    </TableCell>
                    <TableCell className="capitalize">
                      {attempt.status}
                    </TableCell>
                    <TableCell
                      className="max-w-48 truncate font-mono text-xs"
                      title={attempt.providerReference ?? undefined}
                    >
                      {attempt.providerReference || "—"}
                    </TableCell>
                    <TableCell>{formatDate(attempt.createdAt)}</TableCell>
                    <TableCell>{formatDate(attempt.completedAt)}</TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell
                    colSpan={6}
                    className="py-8 text-center text-muted-foreground"
                  >
                    No attempts found for this payment.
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
