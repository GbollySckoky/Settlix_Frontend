"use client";
import { useParams } from "next/navigation";
import { Suspense } from "react";
import usePayment from "@/lib/hook/usePayment";
import { PrivateRoutes } from "@/lib/constants/route";
import {
  RecordDetails,
  dateTime,
} from "@/app/features/overview/_components/RecordView";
import { Skeleton } from "@/components/ui/skeleton";

function PaymentDetails() {
  const { slug } = useParams<{ slug: string }>();
  const { data: item, isPending, error, refetch } = usePayment(slug);
  return (
    <RecordDetails
      title="Payment"
      route={PrivateRoutes.payments}
      loading={isPending}
      error={error}
      retry={() => void refetch()}
      fields={
        item
          ? {
              Reference: item.reference,
              Amount: item.currency + " " + item.amount,
              Status: item.status,
              Gateway: item.paymentGateway,
              "Payment method": item.PaymentMethod,
              "Payment ID": item.id,
              "Customer ID": item.customerId,
              "Merchant ID": item.merchantId,
              Created: dateTime(item.createdAt),
              "Paid at": dateTime(item.paidAt),
              Expires: dateTime(item.expiresAt),
            }
          : {}
      }
    />
  );
}
export default function PaymentPage() {
  return (
    <Suspense fallback={<Skeleton className="m-6 h-80" />}>
      <PaymentDetails />
    </Suspense>
  );
}
