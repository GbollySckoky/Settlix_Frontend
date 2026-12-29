import { Suspense } from "react";
import { SettlementDetailSkeleton } from "@/components/ui/SettlementSkeletons";
import SettlementDetailPage from "@/app/features/settlements/[slug]/page";

export default function SettlementDetailRoute() {
  return (
    <Suspense fallback={<SettlementDetailSkeleton />}>
      <SettlementDetailPage />
    </Suspense>
  );
}
