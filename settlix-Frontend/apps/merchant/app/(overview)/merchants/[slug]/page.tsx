import { Suspense } from "react";
import { MerchantDetailsSkeleton } from "@/components/ui/MerchantSkeletons";
import MerchantDetailFeature from "@/app/features/merchants/[slug]/page";

export default function MerchantDetailRoute() {
  return (
    <Suspense fallback={<MerchantDetailsSkeleton />}>
      <MerchantDetailFeature />
    </Suspense>
  );
}
