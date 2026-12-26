import Link from "next/link";
import { statusBadge } from "@/app/features/overview/finance/_components/StatusBadge";
import { PrivateRoutes } from "@/lib/constants/route";
import useRefunds from "@/lib/hook/useRefunds";
import useRecordFilters from "@/lib/hook/useRecordFilters";
import RecordFilters from "@/app/features/overview/_components/RecordFilters";
import RecordPagination from "@/app/features/overview/_components/RecordPagination";
import {
  RecordTable,
  recordHref,
  recordLink,
  dateTime,
} from "@/app/features/overview/_components/RecordView";

const route = PrivateRoutes.refunds;
const columns = [
  "Refund ID",
  "Amount",
  "Status",
  "Gateway",
  "Created",
  "Payment ID",
  "Merchant ID",
];
export default function RefundTable() {
  const { filters, query, onPageChange } = useRecordFilters(route);
  const { data, isPending, error, refetch } = useRefunds(filters);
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
                {p.id}
              </Link>,
              p.currency + " " + p.amount,
              statusBadge(p.status),
              p.gateway,
              dateTime(p.createdAt),
              recordLink(PrivateRoutes.payments, p.paymentId),
              recordLink(PrivateRoutes.merchants, p.merchantId),
            ],
          })) ?? []
        }
      />
      {data && !error && (
        <RecordPagination
          {...data.pagination}
          label="refunds"
          onPageChange={onPageChange}
        />
      )}
    </>
  );
}
