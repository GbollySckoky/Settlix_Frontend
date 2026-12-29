import { Suspense } from "react";
import { ReconciliationPageSkeleton } from "@/components/ui/ReconciliationSkeletons";
import ReconciliationPage from "@/app/features/reconciliation/page";

export default function ReconciliationRoute() {
  return (
    <Suspense fallback={<ReconciliationPageSkeleton />}>
      <ReconciliationPage />
    </Suspense>
  );
}
