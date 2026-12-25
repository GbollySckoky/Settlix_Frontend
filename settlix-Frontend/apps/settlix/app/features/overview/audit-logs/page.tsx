import { Suspense } from "react";
import { Card } from "@/components/ui/card";
import AuditList from "@/app/features/overview/audit-logs/_components/AuditList";
import AuditTable from "@/app/features/overview/audit-logs/_components/AuditTable";

export default function AuditLogsPage() {
  return (
    <div className="space-y-5 bg-background px-4 py-6 text-foreground sm:px-6 xl:px-9">
      <h1 className="text-[27px] font-bold tracking-tight">Audit logs</h1>
      <Card className="min-w-0 gap-5 border-border shadow-xs">
        <Suspense fallback={<AuditTable loading entries={[]} query="" />}>
          <AuditList />
        </Suspense>
      </Card>
    </div>
  );
}
