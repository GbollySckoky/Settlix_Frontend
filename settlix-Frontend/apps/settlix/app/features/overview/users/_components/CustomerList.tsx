"use client";
import useRecordFilters from "@/lib/hook/useRecordFilters";
import { Card } from "@/components/ui/card";
import CustomerTable from "@/app/features/overview/users/_components/CustomerTable";
import RecordFilters from "@/app/features/overview/_components/RecordFilters";
import RecordPagination from "@/app/features/overview/_components/RecordPagination";
import CustomerError from "@/app/features/overview/users/_components/CustomerError";
import useCustomers from "@/lib/hook/useCustomers";
import { PrivateRoutes } from "@/lib/constants/route";

export default function CustomerList() {
  const { filters, query, onPageChange } = useRecordFilters(
    PrivateRoutes.users,
  );
  const { data, isPending, error, refetch } = useCustomers(filters);
  return (
    <div className="page-layout">
      <h1 className="page-title">Users</h1>
      <Card className="min-w-0 gap-5 border-border shadow-xs">
        <RecordFilters route={PrivateRoutes.users} />
        {error ? (
          <CustomerError error={error} retry={() => void refetch()} />
        ) : (
          <>
            <CustomerTable
              customers={data?.data ?? []}
              loading={isPending}
              query={query}
            />
            {data && (
              <RecordPagination
                {...data.pagination}
                label="users"
                onPageChange={onPageChange}
              />
            )}
          </>
        )}
      </Card>
    </div>
  );
}
