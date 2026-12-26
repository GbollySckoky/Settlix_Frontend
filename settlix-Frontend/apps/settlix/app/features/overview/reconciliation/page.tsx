import { Suspense } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import ReconciliationList from "@/app/features/overview/reconciliation/_components/ReconciliationList";

export default function ReconciliationPage() {
  return (
    <div className="page-layout">
      <h1 className="page-title">Reconciliation</h1>
      <Suspense fallback={<Skeleton className="h-80" />}>
        <ReconciliationList />
      </Suspense>
    </div>
  );
}
