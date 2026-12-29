import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { getApiErrorMessage } from "@/lib/api";
import type { ReconciliationsResponse } from "@/lib/interfaces/merchant-interface";

function formatDate(value?: string) {
  if (!value) return "—";
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? "—"
    : date.toLocaleString("en-GB", { dateStyle: "medium", timeStyle: "short" });
}

export default function ReconciliationTable({
  data,
  error,
  isFetching,
  isPending,
  page,
  onRetry,
  onPageChange,
}: {
  data?: ReconciliationsResponse;
  error: Error | null;
  isFetching: boolean;
  isPending: boolean;
  page: number;
  onRetry: () => void;
  onPageChange: (page: number) => void;
}) {
  const pagination = data?.pagination;
  if (error)
    return (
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
    );

  return (
    <>
      <Table aria-label="Merchant reconciliations" aria-busy={isFetching}>
        <TableHeader className="bg-muted">
          <TableRow>
            <TableHead>Payment ID</TableHead>
            <TableHead>Outcome</TableHead>
            <TableHead>Gateway</TableHead>
            <TableHead>Checked at</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {isPending ? (
            Array.from({ length: 3 }, (_, index) => (
              <TableRow key={index}>
                <TableCell colSpan={4} className="py-5 text-muted-foreground">
                  Loading reconciliation results…
                </TableCell>
              </TableRow>
            ))
          ) : data?.data.length ? (
            data.data.map((record, index) => (
              <TableRow key={record.id ?? `${record.paymentId}-${index}`}>
                <TableCell
                  className="max-w-72 truncate font-mono text-xs"
                  title={record.paymentId}
                >
                  {record.paymentId}
                </TableCell>
                <TableCell>
                  <span className="capitalize">
                    {record.outcome.replaceAll("_", " ")}
                  </span>
                </TableCell>
                <TableCell className="capitalize">
                  {record.gateway || "—"}
                </TableCell>
                <TableCell>
                  {formatDate(record.checkedAt ?? record.createdAt)}
                </TableCell>
              </TableRow>
            ))
          ) : (
            <TableRow>
              <TableCell
                colSpan={4}
                className="py-10 text-center text-muted-foreground"
              >
                No reconciliation results found.
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
      {pagination && (
        <div className="flex items-center justify-between border-t border-border px-4 py-3 text-sm">
          <p className="text-muted-foreground">
            {pagination.total} {pagination.total === 1 ? "result" : "results"}
          </p>
          <div className="flex items-center gap-3">
            <span className="text-muted-foreground">
              Page {pagination.page} of {Math.max(pagination.totalPages, 1)}
            </span>
            <button
              type="button"
              disabled={page <= 1 || isFetching}
              onClick={() => onPageChange(Math.max(1, page - 1))}
              className="h-8 rounded-md border border-border px-2.5 font-medium hover:bg-muted disabled:cursor-not-allowed disabled:opacity-50"
            >
              Previous
            </button>
            <button
              type="button"
              disabled={page >= pagination.totalPages || isFetching}
              onClick={() => onPageChange(page + 1)}
              className="h-8 rounded-md border border-border px-2.5 font-medium hover:bg-muted disabled:cursor-not-allowed disabled:opacity-50"
            >
              Next
            </button>
          </div>
        </div>
      )}
    </>
  );
}
