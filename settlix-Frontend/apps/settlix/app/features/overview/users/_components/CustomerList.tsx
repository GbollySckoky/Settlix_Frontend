"use client";
import { useRouter, useSearchParams } from "next/navigation";
import { Card } from "@/components/ui/card";
import CustomerTable from "@/app/features/overview/users/_components/CustomerTable";
import CustomerFilters from "@/app/features/overview/users/_components/CustomerFilters";
import CustomerPagination from "@/app/features/overview/users/_components/CustomerPagination";
import CustomerError from "@/app/features/overview/users/_components/CustomerError";
import useCustomers from "@/lib/hook/useCustomers";
import { PrivateRoutes } from "@/lib/constants/route";

function dateFilter(value: string | null, end = false) {
  if (!value) return;
  const date = new Date(value + (end ? "T23:59:59.999" : "T00:00:00"));
  return Number.isFinite(date.getTime()) ? date.toISOString() : undefined;
}

export default function CustomerList() {
  const search = useSearchParams();
  const router = useRouter();
  const page = Number(search.get("page"));
  const { data, isPending, error, refetch } = useCustomers({
    page: Number.isSafeInteger(page) && page > 0 ? page : 1,
    limit: 20,
    merchantId: search.get("merchantId") || undefined,
    from: dateFilter(search.get("from")),
    to: dateFilter(search.get("to"), true),
  });
  return (
    <div className="space-y-5 bg-background px-4 py-6 text-foreground sm:px-6 xl:px-9">
      <h1 className="text-[27px] font-bold tracking-tight">Users</h1>
      <Card className="min-w-0 gap-5 border-border shadow-xs">
        <CustomerFilters />
        {error ? (
          <CustomerError error={error} retry={() => void refetch()} />
        ) : (
          <>
            <CustomerTable
              customers={data?.data ?? []}
              loading={isPending}
              query={search.toString()}
            />
            {data && (
              <CustomerPagination
                {...data.pagination}
                onPageChange={(next) => {
                  const params = new URLSearchParams(search.toString());
                  params.set("page", String(next));
                  router.push(PrivateRoutes.users + "?" + params);
                }}
              />
            )}
          </>
        )}
      </Card>
    </div>
  );
}
