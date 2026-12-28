"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { AuditLogDetailSkeleton } from "@/components/ui/AuditLogSkeletons";
import { getApiErrorMessage } from "@/lib/api";
import useAuditLog from "@/lib/hooks/useAuditLog";
import { useActiveMerchant } from "@/lib/hooks/useActiveMerchant";

function formatDate(value: string) {
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? "—"
    : date.toLocaleString("en-GB", { dateStyle: "full", timeStyle: "medium" });
}

function snapshot(value: string | null) {
  if (!value) return "No value recorded";
  try {
    return JSON.stringify(JSON.parse(value), null, 2);
  } catch {
    return value;
  }
}

export default function AuditLogDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { merchantId } = useActiveMerchant();
  const auditLog = useAuditLog(slug);
  const entry = auditLog.data;

  return (
    <div className="page-layout">
      <Link href="/audit-logs" className="text-sm font-medium text-primary hover:underline">
        ← Back to audit logs
      </Link>

      {!merchantId ? (
        <section className="rounded-xl border border-border bg-card p-6 text-sm text-muted-foreground shadow-xs">
          Select a merchant from the sidebar to view its audit entry.
        </section>
      ) : auditLog.isPending ? (
        <AuditLogDetailSkeleton />
      ) : auditLog.error || !entry ? (
        <section className="rounded-xl border border-border bg-card p-6 shadow-xs">
          <p role="alert" className="text-sm text-destructive">
            {auditLog.error ? getApiErrorMessage(auditLog.error) : "Audit entry not found."}
          </p>
          <button
            type="button"
            onClick={() => void auditLog.refetch()}
            className="mt-3 cursor-pointer text-sm font-medium text-primary hover:underline"
          >
            Try again
          </button>
        </section>
      ) : (
        <>
          <div>
            <h1 className="page-title">Audit entry</h1>
            <p className="mt-1 text-sm text-muted-foreground">
              Details for this recorded merchant change.
            </p>
          </div>

          <section className="grid gap-x-6 gap-y-5 rounded-xl border border-border bg-card p-5 shadow-xs sm:grid-cols-2 lg:grid-cols-3">
            <div>
              <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">Action</p>
              <p className="mt-1 break-words text-sm font-semibold">{entry.action || "—"}</p>
            </div>
            <div>
              <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">Date and time</p>
              <time className="mt-1 block text-sm font-semibold" dateTime={entry.createdAt}>
                {formatDate(entry.createdAt)}
              </time>
            </div>
            <div>
              <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">Actor type</p>
              <p className="mt-1 text-sm font-semibold">{entry.actorType || "—"}</p>
            </div>
            <div>
              <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">Actor ID</p>
              <p className="mt-1 break-all font-mono text-xs">{entry.actorId || "—"}</p>
            </div>
            <div>
              <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">Resource ID</p>
              <p className="mt-1 break-all font-mono text-xs">{entry.resourceId || "—"}</p>
            </div>
            <div>
              <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">Merchant ID</p>
              <p className="mt-1 break-all font-mono text-xs">{entry.merchantId || "—"}</p>
            </div>
          </section>

          <section className="grid gap-4 lg:grid-cols-2">
            <div className="overflow-hidden rounded-xl border border-border bg-card shadow-xs">
              <h2 className="border-b border-border px-4 py-3 text-sm font-semibold">Previous value</h2>
              <pre className="max-h-[32rem] overflow-auto p-4 text-xs leading-relaxed whitespace-pre-wrap break-words">
                {snapshot(entry.previous)}
              </pre>
            </div>
            <div className="overflow-hidden rounded-xl border border-border bg-card shadow-xs">
              <h2 className="border-b border-border px-4 py-3 text-sm font-semibold">Current value</h2>
              <pre className="max-h-[32rem] overflow-auto p-4 text-xs leading-relaxed whitespace-pre-wrap break-words">
                {snapshot(entry.current)}
              </pre>
            </div>
          </section>
        </>
      )}
    </div>
  );
}
