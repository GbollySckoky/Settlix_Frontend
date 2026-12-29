import { Suspense } from "react";
import { RefundPageSkeleton } from "@/components/ui/RefundSkeletons";
import RefundsPage from "@/app/features/refunds/page";

export default function RefundsRoute() {
  return (
    <Suspense fallback={<RefundPageSkeleton />}>
      <RefundsPage />
    </Suspense>
  );
}
