"use client";
import { Suspense } from "react";
import { useParams } from "next/navigation";
import { Skeleton } from "@/components/ui/skeleton";
import { PrivateRoutes } from "@/lib/constants/route";
import useReconciliation from "@/lib/hook/useReconciliation";
import {
  RecordDetails,
  dateTime,
} from "@/app/features/overview/_components/RecordView";
import { amount } from "@/app/features/overview/reconciliation/amount";

function CheckDetails() {
  const { slug } = useParams<{ slug: string }>();
  const { data: c, isPending, error, refetch } = useReconciliation(slug);
  return (
    <RecordDetails
      title="Reconciliation"
      route={PrivateRoutes.reconciliation}
      loading={isPending}
      error={error}
      retry={() => void refetch()}
      fields={
        c
          ? {
              Outcome: c.outcome.replaceAll("_", " "),
              Reason: c.reason,
              "Expected amount": amount(c.expectedCurrency, c.expectedAmount),
              "Gateway amount": amount(c.gatewayCurrency, c.gatewayAmount),
              "Payment status": c.paymentStatus,
              "Gateway status": c.gatewayStatus,
              Gateway: c.gateway,
              "Attempt status": c.attemptStatus,
              "Attempt reference": c.attemptReference,
              "Payment ID": c.paymentId,
              "Merchant ID": c.merchantId,
              "Check ID": c.id,
              "Checked by": c.checkedById,
              Checked: dateTime(c.createdAt),
            }
          : {}
      }
    />
  );
}
export default function ReconciliationDetailsPage() {
  return (
    <Suspense fallback={<Skeleton className="m-6 h-80" />}>
      <CheckDetails />
    </Suspense>
  );
}
