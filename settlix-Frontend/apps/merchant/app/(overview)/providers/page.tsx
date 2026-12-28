import { Suspense } from "react";
import { ProviderPageSkeleton } from "@/components/ui/ProviderSkeletons";
import ProvidersPage from "@/app/features/providers/page";

export default function ProvidersRoute() {
  return (
    <Suspense fallback={<ProviderPageSkeleton />}>
      <ProvidersPage />
    </Suspense>
  );
}
