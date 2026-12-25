"use client";
import { Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Card } from "@/components/ui/card";
import { PrivateRoutes } from "@/lib/constants/route";
import useMerchants from "@/lib/hook/useMerchants";
import useRecordFilters from "@/lib/hook/useRecordFilters";
import RecordPagination from "@/app/features/overview/_components/RecordPagination";
import {
  RecordTable,
  recordHref,
  recordLayout,
  recordTitle,
  dateTime,
} from "@/app/features/overview/_components/RecordView";

const route = PrivateRoutes.merchants;
const columns = [
  "Business name",
  "Merchant ID",
  "Country",
  "Status",
  "Created",
];
function Merchants() {
  const { filters, query, onPageChange } = useRecordFilters(route);
  const searchParams = useSearchParams();
  const search = searchParams.get("search") || undefined;
  const status = searchParams.get("status");
  const { data, isPending, error, refetch } = useMerchants({
    page: filters.page,
    limit: filters.limit,
    search,
    status: status === "ACTIVE" || status === "SUSPENDED" ? status : undefined,
  });
  return (
    <>
      <form
        action={route}
        key={query}
        className="flex flex-wrap gap-3 px-5 text-sm"
      >
        <input
          type="search"
          name="search"
          aria-label="Business name"
          placeholder="Search by business name"
          defaultValue={search}
          maxLength={100}
          className="h-10 min-w-0 flex-1 basis-56 rounded-lg border border-border px-3"
        />
        <select
          aria-label="Merchant status"
          name="status"
          defaultValue={status ?? ""}
          className="h-10 rounded-lg border border-border px-3"
        >
          <option value="">All statuses</option>
          <option value="ACTIVE">Active</option>
          <option value="SUSPENDED">Suspended</option>
        </select>
        <button className="h-10 cursor-pointer rounded-lg bg-primary px-4 text-white">
          Apply filters
        </button>
        <Link className="self-center text-primary" href={route}>
          Reset
        </Link>
      </form>
      <RecordTable
        columns={columns}
        loading={isPending}
        error={error}
        retry={() => void refetch()}
        rows={
          data?.data.map((m) => ({
            id: m.id,
            cells: [
              <Link
                key={m.id}
                className="font-semibold text-primary hover:underline"
                href={recordHref(route, m.id, query)}
              >
                {m.businessName || m.id}
              </Link>,
              m.id,
              m.country,
              m.status,
              dateTime(m.createdAt),
            ],
          })) ?? []
        }
      />
      {data && (
        <RecordPagination
          {...data.pagination}
          label="merchants"
          onPageChange={onPageChange}
        />
      )}
    </>
  );
}
export default function MerchantsPage() {
  return (
    <div className={recordLayout}>
      <h1 className={recordTitle}>Merchants</h1>
      <Card className="border-border shadow-xs">
        <Suspense
          fallback={
            <RecordTable
              columns={columns}
              rows={[]}
              loading
              error={null}
              retry={() => {}}
            />
          }
        >
          <Merchants />
        </Suspense>
      </Card>
    </div>
  );
}
