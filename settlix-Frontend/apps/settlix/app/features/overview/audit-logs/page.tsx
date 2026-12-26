import { Suspense } from "react";
import { Card } from "@/components/ui/card";
import AuditList from "@/app/features/overview/audit-logs/_components/AuditList";
import AuditTable from "@/app/features/overview/audit-logs/_components/AuditTable";

export default function AuditLogsPage() {
  return (
    <div className="page-layout">
      <h1 className="page-title">Audit logs</h1>
      <Card className="min-w-0 gap-5 border-border shadow-xs">
        <Suspense fallback={<AuditTable loading entries={[]} query="" />}>
          <AuditList />
        </Suspense>
      </Card>
    </div>
  );
}
