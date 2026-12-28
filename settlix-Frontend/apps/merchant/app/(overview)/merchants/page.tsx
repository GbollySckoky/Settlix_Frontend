import { Suspense } from "react";
import { MerchantListSkeleton } from "@/components/ui/MerchantSkeletons";
import MerchantListFeature from "@/app/features/merchants/MerchantListFeature";

export default function MerchantsRoute() {
  return (
    <Suspense fallback={<MerchantListSkeleton />}>
      <MerchantListFeature />
    </Suspense>
  );
}
