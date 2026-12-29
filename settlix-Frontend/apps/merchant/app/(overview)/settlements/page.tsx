import { Suspense } from "react";
import { SettlementPageSkeleton } from "@/components/ui/SettlementSkeletons";
import SettlementsPage from "@/app/features/settlements/page";

export default function SettlementsRoute() {
  return (
    <Suspense fallback={<SettlementPageSkeleton />}>
      <SettlementsPage />
    </Suspense>
  );
}
