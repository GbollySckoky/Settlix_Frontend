import { Suspense } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import LedgerList from "@/app/features/overview/ledger/_components/LedgerList";

export default function LedgerPage() {
  return (
    <div className="page-layout">
      <h1 className="page-title">Ledger</h1>
      <Suspense fallback={<Skeleton className="h-80" />}>
        <LedgerList />
      </Suspense>
    </div>
  );
}
