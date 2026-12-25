"use client";
import { RefreshCw } from "lucide-react";
import { PrivateRoutes } from "@/lib/constants/route";
import useAuditLogs from "@/lib/hook/useAuditLogs";
import useRecordFilters from "@/lib/hook/useRecordFilters";
import RecordFilters from "@/app/features/overview/_components/RecordFilters";
import RecordPagination from "@/app/features/overview/_components/RecordPagination";
import AuditError from "@/app/features/overview/audit-logs/_components/AuditError";
import AuditTable from "@/app/features/overview/audit-logs/_components/AuditTable";

export default function AuditList() {
  const { filters, query, onPageChange } = useRecordFilters(
    PrivateRoutes.auditLogs,
  );
  const { data, error, isPending, isFetching, refetch } = useAuditLogs(filters);
  return (
    <>
      <RecordFilters route={PrivateRoutes.auditLogs} />
      {error ? (
        <AuditError error={error} retry={() => void refetch()} />
      ) : (
        <>
          <div className="flex items-center justify-between px-5 text-sm text-muted-foreground">
            <span>Newest first</span>
            <button
              type="button"
              className="flex cursor-pointer items-center gap-2 font-medium text-primary disabled:opacity-60"
              disabled={isFetching}
              onClick={() => void refetch()}
            >
              <RefreshCw
                size={15}
                className={isFetching ? "motion-safe:animate-spin" : ""}
              />
              Refresh
            </button>
          </div>
          <AuditTable
            entries={data?.data ?? []}
            query={query}
            loading={isPending}
          />
          {data && (
            <RecordPagination
              {...data.pagination}
              label="audit entries"
              onPageChange={onPageChange}
            />
          )}
        </>
      )}
    </>
  );
}
