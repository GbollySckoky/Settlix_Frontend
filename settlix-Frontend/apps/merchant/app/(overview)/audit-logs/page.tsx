import { Suspense } from "react";
import { AuditLogsPageSkeleton } from "@/components/ui/AuditLogSkeletons";
import AuditLogsPage from "@/app/features/audit-logs/page";

export default function AuditLogsRoute() {
  return (
    <Suspense fallback={<AuditLogsPageSkeleton />}>
      <AuditLogsPage />
    </Suspense>
  );
}
