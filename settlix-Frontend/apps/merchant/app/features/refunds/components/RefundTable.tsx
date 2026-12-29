import Link from "next/link";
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
import type { MerchantRefundsResponse } from "@/lib/interfaces/merchant-interface";

function formatDate(value: string) {
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? "—"
    : date.toLocaleString("en-GB", { dateStyle: "medium", timeStyle: "short" });
}

export default function RefundTable({
  data,
  isPending,
  isFetching,
  error,
  page,
  onRetry,
  onPageChange,
}: {
  data?: MerchantRefundsResponse;
  isPending: boolean;
  isFetching: boolean;
  error: Error | null;
  page: number;
  onRetry: () => void;
  onPageChange: (page: number) => void;
}) {
  const pagination = data?.pagination;

  return (
    <section className="overflow-hidden rounded-xl border border-border bg-card shadow-xs">
      {error ? (
        <div className="px-4 py-10 text-center">
          <p role="alert" className="text-sm text-destructive">
            {getApiErrorMessage(error)}
          </p>
          <button
            type="button"
            onClick={onRetry}
            className="mt-2 cursor-pointer text-sm font-medium text-primary hover:underline"
          >
            Try again
          </button>
        </div>
      ) : (
        <Table aria-label="Merchant refunds" aria-busy={isFetching}>
          <TableHeader className="bg-muted">
            <TableRow>
              <TableHead>Payment ID</TableHead>
              <TableHead>Amount</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Gateway</TableHead>
              <TableHead>Requested by</TableHead>
              <TableHead>Created</TableHead>
              <TableHead>Refund ID</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isPending ? (
              Array.from({ length: 5 }, (_, row) => (
                <TableRow key={row} aria-hidden="true">
                  {Array.from({ length: 7 }, (_, cell) => (
                    <TableCell key={cell}>
                      <Skeleton className="h-4 w-24 max-w-full" />
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : data?.data.length ? (
              data.data.map((refund) => (
                <TableRow key={refund.id}>
                  <TableCell>
                    <Link
                      href={`/refunds/${encodeURIComponent(refund.id)}`}
                      className="font-mono text-xs text-primary hover:underline"
                    >
                      {refund.paymentId}
                    </Link>
                  </TableCell>
                  <TableCell className="font-medium tabular-nums">
                    {refund.currency ? `${refund.currency} ` : ""}
                    {refund.amount}
                  </TableCell>
                  <TableCell>
                    <span className="rounded-full bg-muted px-2.5 py-1 text-xs font-semibold capitalize">
                      {refund.status}
                    </span>
                  </TableCell>
                  <TableCell className="capitalize">
                    {refund.gateway || "—"}
                  </TableCell>
                  <TableCell className="font-mono text-xs">
                    {refund.requestedById}
                  </TableCell>
                  <TableCell>{formatDate(refund.createdAt)}</TableCell>
                  <TableCell>
                    <Link
                      href={`/refunds/${encodeURIComponent(refund.id)}`}
                      className="font-mono text-xs text-primary hover:underline"
                    >
                      {refund.id}
                    </Link>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={7}
                  className="py-10 text-center text-muted-foreground"
                >
                  No refunds found for this merchant.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      )}
      {pagination && !error && (
        <nav
          aria-label="Refund pages"
          className="flex flex-wrap items-center justify-between gap-3 border-t border-border px-4 py-3 text-sm"
        >
          <span className="text-muted-foreground">
            {pagination.page <= pagination.totalPages
              ? `${(pagination.page - 1) * pagination.limit + 1}–${Math.min(pagination.page * pagination.limit, pagination.total)} of ${pagination.total} refunds`
              : `${pagination.total} refunds`}
          </span>
          <div className="flex gap-2">
            <button
              type="button"
              className="h-9 cursor-pointer rounded-lg border border-border px-3 hover:bg-muted disabled:cursor-default disabled:opacity-40"
              disabled={page <= 1 || isFetching}
              onClick={() => onPageChange(page - 1)}
            >
              Previous
            </button>
            <button
              type="button"
              className="h-9 cursor-pointer rounded-lg border border-border px-3 hover:bg-muted disabled:cursor-default disabled:opacity-40"
              disabled={page >= pagination.totalPages || isFetching}
              onClick={() => onPageChange(page + 1)}
            >
              Next
            </button>
          </div>
        </nav>
      )}
    </section>
  );
}
