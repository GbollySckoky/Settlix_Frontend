import Link from "next/link";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { AuditLogRowsSkeleton } from "@/components/ui/AuditLogSkeletons";
import { getApiErrorMessage } from "@/lib/api";
import type { AuditLogsResponse } from "@/lib/interfaces/merchant-interface";

function formatDate(value: string) {
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? "—"
    : date.toLocaleString("en-GB", { dateStyle: "medium", timeStyle: "short" });
}

export default function AuditLogTable({
  data,
  isPending,
  error,
  page,
  isFetching,
  onRetry,
  onPageChange,
}: {
  data?: AuditLogsResponse;
  isPending: boolean;
  error: Error | null;
  page: number;
  isFetching: boolean;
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
      <Table aria-label="Merchant audit logs" aria-busy={isPending}>
        <TableHeader className="bg-muted">
          <TableRow>
            <TableHead>Action</TableHead>
            <TableHead>Date and time</TableHead>
            <TableHead>Actor</TableHead>
            <TableHead>Actor ID</TableHead>
            <TableHead>Resource ID</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {isPending ? (
            <AuditLogRowsSkeleton />
          ) : data?.data.length ? (
            data.data.map((entry) => (
              <TableRow
                key={entry.id}
                className="cursor-pointer focus-within:bg-muted/50 hover:bg-muted/50"
              >
                <TableCell className="font-medium">
                  <Link
                    href={`/audit-logs/${encodeURIComponent(entry.id)}`}
                    className="text-primary hover:underline"
                  >
                    {entry.action}
                  </Link>
                </TableCell>
                <TableCell>
                  <time dateTime={entry.createdAt}>
                    {formatDate(entry.createdAt)}
                  </time>
                </TableCell>
                <TableCell>{entry.actorType || "—"}</TableCell>
                <TableCell>
                  <span
                    className="block max-w-48 truncate font-mono text-xs"
                    title={entry.actorId ?? undefined}
                  >
                    {entry.actorId || "—"}
                  </span>
                </TableCell>
                <TableCell>
                  <span
                    className="block max-w-48 truncate font-mono text-xs"
                    title={entry.resourceId}
                  >
                    {entry.resourceId || "—"}
                  </span>
                </TableCell>
              </TableRow>
            ))
          ) : (
            <TableRow>
              <TableCell
                colSpan={5}
                className="py-10 text-center text-muted-foreground"
              >
                No audit entries found for this merchant.
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
      {pagination && (
        <div className="flex items-center justify-between border-t border-border px-4 py-3 text-sm">
          <p className="text-muted-foreground">
            {pagination.total} {pagination.total === 1 ? "entry" : "entries"}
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
