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
    <div className="space-y-5 bg-background px-4 py-6 text-foreground sm:px-6 xl:px-9">
      <h1 className="text-[27px] font-bold tracking-tight">Users</h1>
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
