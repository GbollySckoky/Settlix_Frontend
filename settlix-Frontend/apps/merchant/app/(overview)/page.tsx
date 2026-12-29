import { Suspense } from "react";
import { OverviewSkeleton } from "@/components/ui/OverviewSkeleton";
import OverviewPage from "@/app/features/overview/page";

export default function OverviewRoute() {
  return (
    <Suspense fallback={<OverviewSkeleton />}>
      <OverviewPage />
    </Suspense>
  );
}
