import { Suspense } from "react";
import { RefundDetailSkeleton } from "@/components/ui/RefundSkeletons";
import RefundDetailPage from "@/app/features/refunds/[slug]/page";

export default function RefundDetailRoute() {
  return (
    <Suspense fallback={<RefundDetailSkeleton />}>
      <RefundDetailPage />
    </Suspense>
  );
}
