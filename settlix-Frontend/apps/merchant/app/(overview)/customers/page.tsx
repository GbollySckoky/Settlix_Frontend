import { Suspense } from "react";
import { CustomerListSkeleton } from "@/components/ui/CustomerSkeletons";
import CustomersPage from "@/app/features/customers/page";

export default function CustomersRoute() {
  return (
    <Suspense fallback={<CustomerListSkeleton />}>
      <CustomersPage />
    </Suspense>
  );
}
