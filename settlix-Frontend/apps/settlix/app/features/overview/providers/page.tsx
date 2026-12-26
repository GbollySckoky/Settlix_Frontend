import { Suspense } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import ProviderList from "@/app/features/overview/providers/_components/ProviderList";

export default function ProvidersPage() {
  return (
    <div className="page-layout">
      <h1 className="page-title">Providers</h1>
      <Suspense fallback={<Skeleton className="h-80" />}>
        <ProviderList />
      </Suspense>
    </div>
  );
}
