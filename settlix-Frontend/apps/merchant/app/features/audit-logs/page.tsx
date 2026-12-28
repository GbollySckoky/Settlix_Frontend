"use client";

import { useState } from "react";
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
import useAuditLogs from "@/lib/hooks/useAuditLogs";
import { useActiveMerchant } from "@/lib/hooks/useActiveMerchant";

const pageSize = 20;

function formatDate(value: string) {
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? "—"
    : date.toLocaleString("en-GB", { dateStyle: "medium", timeStyle: "short" });
}

export default function AuditLogsPage() {
  const { merchantId } = useActiveMerchant();
  const [page, setPage] = useState(1);
  const auditLogs = useAuditLogs({ page, limit: pageSize });
  const pagination = auditLogs.data?.pagination;

  return (
    <div className="page-layout">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="page-title">Audit logs</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Review changes recorded for the selected merchant.
          </p>
        </div>
        <button
          type="button"
          disabled={!merchantId || auditLogs.isFetching}
          onClick={() => void auditLogs.refetch()}
          className="h-9 cursor-pointer rounded-lg border border-border bg-card px-3 text-sm font-medium hover:bg-muted disabled:cursor-wait disabled:opacity-60"
        >
          {auditLogs.isFetching ? "Refreshing…" : "Refresh"}
        </button>
      </div>

      <section className="overflow-hidden rounded-xl border border-border bg-card shadow-xs">
        {!merchantId ? (
          <p className="px-4 py-10 text-center text-sm text-muted-foreground">
            Select a merchant from the sidebar to view its audit logs.
          </p>
        ) : auditLogs.error ? (
          <div className="px-4 py-10 text-center">
            <p role="alert" className="text-sm text-destructive">
              {getApiErrorMessage(auditLogs.error)}
            </p>
            <button
              type="button"
              onClick={() => void auditLogs.refetch()}
              className="mt-2 cursor-pointer text-sm font-medium text-primary hover:underline"
            >
              Try again
            </button>
          </div>
        ) : (
          <>
            <Table aria-label="Merchant audit logs" aria-busy={auditLogs.isPending}>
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
                {auditLogs.isPending ? (
                  <AuditLogRowsSkeleton />
                ) : auditLogs.data?.data.length ? (
                  auditLogs.data.data.map((entry) => (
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
                        <time dateTime={entry.createdAt}>{formatDate(entry.createdAt)}</time>
                      </TableCell>
                      <TableCell>{entry.actorType || "—"}</TableCell>
                      <TableCell>
                        <span className="block max-w-48 truncate font-mono text-xs" title={entry.actorId ?? undefined}>
                          {entry.actorId || "—"}
                        </span>
                      </TableCell>
                      <TableCell>
                        <span className="block max-w-48 truncate font-mono text-xs" title={entry.resourceId}>
                          {entry.resourceId || "—"}
                        </span>
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={5} className="py-10 text-center text-muted-foreground">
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
                    disabled={page <= 1 || auditLogs.isFetching}
                    onClick={() => setPage((current) => Math.max(1, current - 1))}
                    className="h-8 rounded-md border border-border px-2.5 font-medium hover:bg-muted disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    Previous
                  </button>
                  <button
                    type="button"
                    disabled={page >= pagination.totalPages || auditLogs.isFetching}
                    onClick={() => setPage((current) => current + 1)}
                    className="h-8 rounded-md border border-border px-2.5 font-medium hover:bg-muted disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    Next
                  </button>
                </div>
              </div>
            )}
          </>
        )}
      </section>
    </div>
  );
}
