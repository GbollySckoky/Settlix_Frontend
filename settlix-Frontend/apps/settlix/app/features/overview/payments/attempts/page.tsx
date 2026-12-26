"use client";
import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { Card } from "@/components/ui/card";
import { PrivateRoutes } from "@/lib/constants/route";
import type {
  AttemptStatus,
  PaymentAttemptParams,
} from "@/lib/interface/payment-interface";
import useAllPaymentAttempts from "@/lib/hook/useAllPaymentAttempts";
import useRecordFilters from "@/lib/hook/useRecordFilters";
import RecordFilters from "@/app/features/overview/_components/RecordFilters";
import RecordPagination from "@/app/features/overview/_components/RecordPagination";
import {
  dateTime,
  recordLink,
  RecordTable,
  recordLayout,
} from "@/app/features/overview/_components/RecordView";
import PaymentTabs from "@/app/features/overview/payments/_components/PaymentTabs";

const route = PrivateRoutes.paymentAttempts;
const columns = [
  "Attempt",
  "Payment reference",
  "Status",
  "Gateway",
  "Provider reference",
  "Created",
  "Completed",
];

const statuses: AttemptStatus[] = [
  "initiated",
  "pending",
  "ongoing",
  "processing",
  "queued",
  "success",
  "failed",
  "declined",
  "abandoned",
  "reversed",
  "unknown",
];

function AttemptsTable() {
  const search = useSearchParams();
  const { filters: recordFilters, onPageChange } = useRecordFilters(route);
  const rawStatus = search.get("status");
  const status = statuses.find((value) => value === rawStatus);
  const rawGateway = search.get("gateway");
  const gateway = ["paystack", "flutterwave", "monnify"].find(
    (value) => value === rawGateway,
  ) as PaymentAttemptParams["gateway"] | undefined;
  const filters: PaymentAttemptParams = {
    ...recordFilters,
    status: status || undefined,
    gateway: gateway || undefined,
  };
  const { data, isPending, error, refetch } = useAllPaymentAttempts(filters);

  return (
    <>
      <RecordFilters route={route}>
        <label className="min-w-0 flex-[1_1_9rem]">
          Status
          <select
            name="status"
            defaultValue={status ?? ""}
            className="mt-1.5 block h-10 w-full rounded-lg border border-input bg-card px-3 text-sm font-normal text-foreground focus:outline-primary"
          >
            <option value="">All statuses</option>
            {statuses.map((value) => (
              <option key={value} value={value}>
                {value}
              </option>
            ))}
          </select>
        </label>
        <label className="min-w-0 flex-[1_1_9rem]">
          Gateway
          <select
            name="gateway"
            defaultValue={gateway ?? ""}
            className="mt-1.5 block h-10 w-full rounded-lg border border-input bg-card px-3 text-sm font-normal text-foreground focus:outline-primary"
          >
            <option value="">All gateways</option>
            <option value="paystack">Paystack</option>
            <option value="flutterwave">Flutterwave</option>
            <option value="monnify">Monnify</option>
          </select>
        </label>
      </RecordFilters>
      <RecordTable
        columns={columns}
        loading={isPending}
        error={error}
        retry={() => void refetch()}
        rows={
          data?.data.map((attempt) => ({
            id: attempt.id,
            cells: [
              attempt.attemptNumber,
              recordLink(
                PrivateRoutes.payments,
                attempt.paymentId,
                attempt.reference,
              ) ?? attempt.reference,
              attempt.status,
              attempt.paymentGateway,
              attempt.providerReference ?? "—",
              dateTime(attempt.createdAt),
              dateTime(attempt.completedAt),
            ],
          })) ?? []
        }
      />
      {data && (
        <RecordPagination
          {...data.pagination}
          label="payment attempts"
          onPageChange={onPageChange}
        />
      )}
    </>
  );
}

export default function PaymentAttemptsPage() {
  return (
    <div className={recordLayout}>
      <h1 className="page-title">Payment attempts</h1>
      <Card className="overflow-hidden border-border shadow-xs">
        <PaymentTabs attempts />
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
          <AttemptsTable />
        </Suspense>
      </Card>
    </div>
  );
}
