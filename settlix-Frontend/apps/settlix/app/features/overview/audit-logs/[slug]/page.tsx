"use client";
import { Suspense } from "react";
import { useParams, useSearchParams } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AuditDetailsSkeleton } from "@/components/ui/AuditLogSkeletons";
import AuditError from "@/app/features/overview/audit-logs/_components/AuditError";
import { PrivateRoutes } from "@/lib/constants/route";
import useAuditLog from "@/lib/hook/useAuditLog";

function formatValue(value: string | null) {
  if (value == null) return "No recorded value";
  try {
    return JSON.stringify(JSON.parse(value), null, 2);
  } catch {
    return value;
  }
}

function AuditEntry() {
  const { slug } = useParams<{ slug: string }>();
  const query = useSearchParams().toString();
  const { data: entry, isPending, error, refetch } = useAuditLog(slug);
  return (
    <>
      <Link
        href={PrivateRoutes.auditLogs + (query ? "?" + query : "")}
        className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline"
      >
        <ArrowLeft size={16} />
        Back to audit logs
      </Link>
      <h1 className="text-[27px] font-bold tracking-tight">Audit entry</h1>
      {isPending ? (
        <AuditDetailsSkeleton />
      ) : error ? (
        <AuditError error={error} retry={() => void refetch()} />
      ) : (
        entry && (
          <Card className="border-border shadow-xs">
            <CardHeader>
              <CardTitle className="text-xl wrap-anywhere">
                {entry.action}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-7">
              <dl className="grid gap-6 border-t border-border pt-6 sm:grid-cols-2">
                {Object.entries({
                  "Entry ID": entry.id,
                  "Date and time": new Date(entry.createdAt).toLocaleString(
                    "en-GB",
                    { dateStyle: "long", timeStyle: "long" },
                  ),
                  "Actor type": entry.actorType,
                  "Actor ID": entry.actorId,
                  "Merchant ID": entry.merchantId,
                  "Resource ID": entry.resourceId,
                }).map(([label, value]) => (
                  <div key={label}>
                    <dt className="text-xs text-muted-foreground">{label}</dt>
                    <dd className="mt-2 text-sm font-medium wrap-anywhere">
                      {value ?? "—"}
                    </dd>
                  </div>
                ))}
              </dl>
              <div className="grid gap-4 lg:grid-cols-2">
                {Object.entries({
                  Previous: entry.previous,
                  Current: entry.current,
                }).map(([label, value]) => (
                  <section
                    key={label}
                    className="min-w-0 rounded-lg border border-border bg-muted p-4"
                  >
                    <h2 className="mb-3 text-sm font-semibold">{label}</h2>
                    <pre className="max-h-96 overflow-auto text-xs leading-6 wrap-anywhere whitespace-pre-wrap">
                      {formatValue(value)}
                    </pre>
                  </section>
                ))}
              </div>
            </CardContent>
          </Card>
        )
      )}
    </>
  );
}

export default function AuditEntryPage() {
  return (
    <div className="space-y-5 px-4 py-6 text-foreground sm:px-6 xl:px-9">
      <Suspense fallback={<AuditDetailsSkeleton />}>
        <AuditEntry />
      </Suspense>
    </div>
  );
}
