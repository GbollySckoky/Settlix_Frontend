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
import type { MerchantSettlementsResponse } from "@/lib/interfaces/merchant-interface";

function formatDate(value?: string) {
  if (!value) return "—";
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? "—"
    : date.toLocaleString("en-GB", { dateStyle: "medium", timeStyle: "short" });
}

function statusClass(status: string) {
  if (status === "reported_received") return "bg-success-bg text-success";
  if (status === "discrepancy") return "bg-destructive/10 text-destructive";
  return "bg-muted text-muted-foreground";
}

export default function SettlementTable({
  data,
  isPending,
  isFetching,
  error,
  page,
  onRetry,
  onPageChange,
}: {
  data?: MerchantSettlementsResponse;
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
        <Table aria-label="Merchant settlements" aria-busy={isFetching}>
          <TableHeader className="bg-muted">
            <TableRow>
              <TableHead>Reference</TableHead>
              <TableHead>Net amount</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Gross amount</TableHead>
              <TableHead>Fees</TableHead>
              <TableHead>Gateway</TableHead>
              <TableHead>Created</TableHead>
              <TableHead>Settlement ID</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isPending ? (
              Array.from({ length: 5 }, (_, row) => (
                <TableRow key={row} aria-hidden="true">
                  {Array.from({ length: 8 }, (_, cell) => (
                    <TableCell key={cell}>
                      <Skeleton className="h-4 w-24 max-w-full" />
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : data?.data.length ? (
              data.data.map((settlement) => (
                <TableRow key={settlement.id}>
                  <TableCell>
                    <Link
                      href={`/settlements/${encodeURIComponent(settlement.id)}`}
                      className="font-semibold text-primary hover:underline"
                    >
                      {settlement.reference}
                    </Link>
                  </TableCell>
                  <TableCell className="font-medium tabular-nums">
                    {settlement.currency} {settlement.netAmount}
                  </TableCell>
                  <TableCell>
                    <span
                      className={`rounded-full px-2.5 py-1 text-xs font-semibold capitalize ${statusClass(settlement.status)}`}
                    >
                      {settlement.status.replaceAll("_", " ")}
                    </span>
                  </TableCell>
                  <TableCell className="tabular-nums">
                    {settlement.currency} {settlement.grossAmount}
                  </TableCell>
                  <TableCell className="tabular-nums">
                    {settlement.currency} {settlement.feeAmount}
                  </TableCell>
                  <TableCell className="capitalize">
                    {settlement.gateway}
                  </TableCell>
                  <TableCell>{formatDate(settlement.createdAt)}</TableCell>
                  <TableCell>
                    <Link
                      href={`/settlements/${encodeURIComponent(settlement.id)}`}
                      className="font-mono text-xs text-primary hover:underline"
                    >
                      {settlement.id}
                    </Link>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={8}
                  className="py-10 text-center text-muted-foreground"
                >
                  No settlements found for this merchant.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      )}
      {pagination && !error && (
        <nav
          aria-label="Settlement pages"
          className="flex flex-wrap items-center justify-between gap-3 border-t border-border px-4 py-3 text-sm"
        >
          <span className="text-muted-foreground">
            {pagination.page <= pagination.totalPages
              ? `${(pagination.page - 1) * pagination.limit + 1}–${Math.min(pagination.page * pagination.limit, pagination.total)} of ${pagination.total} settlements`
              : `${pagination.total} settlements`}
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
