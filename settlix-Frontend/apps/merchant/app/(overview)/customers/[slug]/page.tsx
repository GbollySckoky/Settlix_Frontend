import { Suspense } from "react";
import { CustomerDetailsSkeleton } from "@/components/ui/CustomerSkeletons";
import CustomerDetailPage from "@/app/features/customers/[slug]/page";

export default function CustomerDetailRoute() {
  return (
    <Suspense fallback={<CustomerDetailsSkeleton />}>
      <CustomerDetailPage />
    </Suspense>
  );
}
