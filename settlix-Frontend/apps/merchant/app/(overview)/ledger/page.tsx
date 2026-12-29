import { Suspense } from "react";
import { LedgerPageSkeleton } from "@/components/ui/LedgerSkeletons";
import LedgerPage from "@/app/features/ledger/page";

export default function LedgerRoute() {
  return (
    <Suspense fallback={<LedgerPageSkeleton />}>
      <LedgerPage />
    </Suspense>
  );
}
