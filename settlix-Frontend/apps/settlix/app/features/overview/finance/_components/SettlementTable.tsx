import Link from "next/link";
import { statusBadge } from "@/app/features/overview/finance/_components/StatusBadge";
import { PrivateRoutes } from "@/lib/constants/route";
import useSettlements from "@/lib/hook/useSettlements";
import useRecordFilters from "@/lib/hook/useRecordFilters";
import RecordFilters from "@/app/features/overview/_components/RecordFilters";
import RecordPagination from "@/app/features/overview/_components/RecordPagination";
import {
  RecordTable,
  recordHref,
  recordLink,
  dateTime,
} from "@/app/features/overview/_components/RecordView";

const route = PrivateRoutes.settlements;
const columns = [
  "Reference",
  "Net amount",
  "Status",
  "Gross amount",
  "Fees",
  "Gateway",
  "Created",
  "Merchant ID",
  "Settlement ID",
];
export default function SettlementTable() {
  const { filters, query, onPageChange } = useRecordFilters(route);
  const { data, isPending, error, refetch } = useSettlements(filters);
  return (
    <>
      <RecordFilters route={route} />
      <RecordTable
        columns={columns}
        loading={isPending}
        error={error}
        retry={() => void refetch()}
        rows={
          data?.data.map((p) => ({
            id: p.id,
            cells: [
              <Link
                key={p.id}
                className="font-semibold text-primary hover:underline"
                href={recordHref(route, p.id, query)}
              >
                {p.reference}
              </Link>,
              p.currency + " " + p.netAmount,
              statusBadge(p.status),
              p.currency + " " + p.grossAmount,
              p.currency + " " + p.feeAmount,
              p.gateway,
              dateTime(p.createdAt),
              recordLink(PrivateRoutes.merchants, p.merchantId),
              <Link
                key="id"
                className="text-primary hover:underline"
                href={recordHref(route, p.id, query)}
              >
                {p.id}
              </Link>,
            ],
          })) ?? []
        }
      />
      {data && !error && (
        <RecordPagination
          {...data.pagination}
          label="settlements"
          onPageChange={onPageChange}
        />
      )}
    </>
  );
}
