"use client";
import { Suspense } from "react";
import Link from "next/link";
import { Card } from "@/components/ui/card";
import { PrivateRoutes } from "@/lib/constants/route";
import usePayments from "@/lib/hook/usePayments";
import useRecordFilters from "@/lib/hook/useRecordFilters";
import RecordFilters from "@/app/features/overview/_components/RecordFilters";
import RecordPagination from "@/app/features/overview/_components/RecordPagination";
import {
  RecordTable,
  recordHref,
  recordLayout,
  dateTime,
} from "@/app/features/overview/_components/RecordView";
import PaymentTabs from "@/app/features/overview/payments/_components/PaymentTabs";

const route = PrivateRoutes.payments;
const columns = ["Reference", "Amount", "Status", "Gateway", "Created"];
function Payments() {
  const { filters, query, onPageChange } = useRecordFilters(route);
  const { data, isPending, error, refetch } = usePayments(filters);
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
                {p.reference || p.id}
              </Link>,
              p.currency + " " + p.amount,
              p.status,
              p.paymentGateway,
              dateTime(p.createdAt),
            ],
          })) ?? []
        }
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
export default function PaymentsPage() {
  return (
    <div className={recordLayout}>
      <h1 className="page-title">Payments</h1>
      <Card className="border-border shadow-xs">
        <PaymentTabs />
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
          <Payments />
        </Suspense>
      </Card>
    </div>
  );
}
