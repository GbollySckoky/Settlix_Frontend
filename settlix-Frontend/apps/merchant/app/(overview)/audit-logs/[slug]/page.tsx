import { Suspense } from "react";
import { AuditLogDetailSkeleton } from "@/components/ui/AuditLogSkeletons";
import AuditLogDetailPage from "@/app/features/audit-logs/[slug]/page";

export default function AuditLogDetailRoute() {
  return (
    <Suspense fallback={<AuditLogDetailSkeleton />}>
      <AuditLogDetailPage />
    </Suspense>
  );
}
