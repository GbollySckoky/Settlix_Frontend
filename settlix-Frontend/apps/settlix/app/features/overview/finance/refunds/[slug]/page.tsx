"use client";
import { useParams } from "next/navigation";
import { Suspense } from "react";
import useRefund from "@/lib/hook/useRefund";
import { PrivateRoutes } from "@/lib/constants/route";
import {
  RecordDetails,
  recordLink,
  dateTime,
} from "@/app/features/overview/_components/RecordView";
import { Skeleton } from "@/components/ui/skeleton";

function RefundDetails() {
  const { slug } = useParams<{ slug: string }>();
  const { data: item, isPending, error, refetch } = useRefund(slug);
  const amount = (value: string) => item?.currency + " " + value;
  return (
    <RecordDetails
      title="Refund"
      route={PrivateRoutes.refunds}
      loading={isPending}
      error={error}
      retry={() => void refetch()}
      fields={
        item
          ? {
              Amount: amount(item.amount),
              Reason: item.reason,
              "Payment ID": recordLink(PrivateRoutes.payments, item.paymentId),
              "Requested by": recordLink(
                PrivateRoutes.merchantUsers,
                item.requestedById,
              ),
              "Provider refund ID": item.providerRefundId,
              "Attempt reference": item.attemptReference,
              "Transaction reference": item.transactionReference,
              Updated: dateTime(item.updatedAt),
              Status: item.status.replaceAll("_", " "),
              Gateway: item.gateway,
              "Merchant ID": recordLink(
                PrivateRoutes.merchants,
                item.merchantId,
              ),
              "Refund ID": item.id,
              Created: dateTime(item.createdAt),
            }
          : {}
      }
    />
  );
}
export default function RefundPage() {
  return (
    <Suspense fallback={<Skeleton className="m-6 h-80" />}>
      <RefundDetails />
    </Suspense>
  );
}
