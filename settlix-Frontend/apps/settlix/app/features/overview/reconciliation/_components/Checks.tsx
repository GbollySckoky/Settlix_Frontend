import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { PrivateRoutes } from "@/lib/constants/route";
import { outcomes } from "@/lib/interface/reconciliation-interface";
import useRecordFilters from "@/lib/hook/useRecordFilters";
import useReconciliations from "@/lib/hook/useReconciliations";
import {
  RecordTable,
  recordHref,
  dateTime,
} from "@/app/features/overview/_components/RecordView";
import RecordPagination from "@/app/features/overview/_components/RecordPagination";
import { amount } from "@/app/features/overview/reconciliation/amount";

export default function Checks() {
  const { filters, query, onPageChange } = useRecordFilters(
    PrivateRoutes.reconciliation,
  );
  const selected = useSearchParams().get("outcome");
  const outcome = outcomes.find((key) => key === selected);
  const { data, error, isPending, refetch } = useReconciliations({
    ...filters,
    outcome,
  });
  return (
    <>
      <RecordTable
        columns={[
          "Payment ID",
          "Gateway",
          "Payment status",
          "Expected",
          "Gateway amount",
          "Outcome",
          "Checked",
        ]}
        loading={isPending}
        error={error}
        retry={() => void refetch()}
        rows={(data?.data ?? []).map((c) => ({
          id: c.id,
          cells: [
            <Link
              key="details"
              className="block max-w-48 truncate font-semibold text-primary hover:underline"
              title={c.paymentId}
              href={recordHref(PrivateRoutes.reconciliation, c.id, query)}
            >
              {c.paymentId}
            </Link>,
            c.gateway,
            c.paymentStatus,
            amount(c.expectedCurrency, c.expectedAmount),
            amount(c.gatewayCurrency, c.gatewayAmount),
            <span
              key="outcome"
              className={
                "rounded-md px-2 py-1 text-xs font-medium capitalize " +
                (c.outcome === "matched"
                  ? "bg-success-bg text-success"
                  : c.outcome === "mismatch"
                    ? "bg-error-bg text-destructive"
                    : "bg-warning-bg text-warning")
              }
            >
              {c.outcome.replaceAll("_", " ")}
            </span>,
            dateTime(c.createdAt),
          ],
        }))}
      />
      {data && (
        <RecordPagination
          {...data.pagination}
          label="checks"
          onPageChange={onPageChange}
        />
      )}
    </>
  );
}
