import Link from "next/link";
import { PrivateRoutes } from "@/lib/constants/route";
import useRecordFilters from "@/lib/hook/useRecordFilters";
import useUnreconciledPayments from "@/lib/hook/useUnreconciledPayments";
import {
  RecordTable,
  recordHref,
  dateTime,
} from "@/app/features/overview/_components/RecordView";
import RecordPagination from "@/app/features/overview/_components/RecordPagination";
import { amount } from "@/app/features/overview/reconciliation/amount";

export default function UnreconciledPayments() {
  const { filters, onPageChange } = useRecordFilters(
    PrivateRoutes.reconciliation,
  );
  const { data, error, isPending, refetch } = useUnreconciledPayments(filters);
  return (
    <>
      <p className="px-5 text-sm text-muted-foreground">
        Successful payments with no recorded reconciliation check.
      </p>
      <RecordTable
        columns={["Reference", "Merchant ID", "Amount", "Status", "Created"]}
        loading={isPending}
        error={error}
        retry={() => void refetch()}
        rows={(data?.data ?? []).map((p) => ({
          id: p.id,
          cells: [
            <Link
              key="details"
              className="font-semibold text-primary hover:underline"
              href={recordHref(PrivateRoutes.payments, p.id, "")}
            >
              {p.reference || p.id}
            </Link>,
            p.merchantId,
            amount(p.currency, p.amount),
            p.status,
            dateTime(p.createdAt),
          ],
        }))}
      />
      {data && (
        <RecordPagination
          {...data.pagination}
          label="payments"
          onPageChange={onPageChange}
        />
      )}
    </>
  );
}
