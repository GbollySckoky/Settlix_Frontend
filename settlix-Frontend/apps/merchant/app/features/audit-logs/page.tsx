"use client";

import { useState } from "react";
import AuditLogTable from "./components/AuditLogTable";
import useAuditLogs from "@/lib/hooks/useAuditLogs";
import { useActiveMerchant } from "@/lib/hooks/useActiveMerchant";

const pageSize = 20;

export default function AuditLogsPage() {
  const { merchantId } = useActiveMerchant();
  const [page, setPage] = useState(1);
  const auditLogs = useAuditLogs({ page, limit: pageSize });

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

      {!merchantId ? (
        <section className="overflow-hidden rounded-xl border border-border bg-card shadow-xs">
          <p className="px-4 py-10 text-center text-sm text-muted-foreground">
            Select a merchant from the sidebar to view its audit logs.
          </p>
        </section>
      ) : (
        <section className="overflow-hidden rounded-xl border border-border bg-card shadow-xs">
          <AuditLogTable
            data={auditLogs.data}
            isPending={auditLogs.isPending}
            error={auditLogs.error}
            page={page}
            isFetching={auditLogs.isFetching}
            onRetry={() => void auditLogs.refetch()}
            onPageChange={setPage}
          />
        </section>
      )}
    </div>
  );
}
