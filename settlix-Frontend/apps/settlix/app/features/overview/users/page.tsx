import { Suspense } from "react";
import CustomerList from "@/app/features/overview/users/_components/CustomerList";
import CustomerTable from "@/app/features/overview/users/_components/CustomerTable";

export default function UsersPage() {
  return (
    <Suspense fallback={<CustomerTable customers={[]} query="" loading />}>
      <CustomerList />
    </Suspense>
  );
}
