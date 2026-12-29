"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import PaymentDetailsCard from "../components/PaymentDetailsCard";
import PaymentMetadataCard from "../components/PaymentMetadataCard";
import { getApiErrorMessage } from "@/lib/api";
import { useActiveMerchant } from "@/lib/hooks/useActiveMerchant";
import { useMerchantPayment } from "@/lib/hooks/usePayments";

function PaymentDetailsSkeleton() {
  return (
    <section
      aria-label="Loading payment details"
      className="grid gap-4 rounded-xl border border-border bg-card p-5 shadow-xs sm:grid-cols-2 lg:grid-cols-3"
    >
      {Array.from({ length: 9 }, (_, index) => (
        <div key={index} className="space-y-2">
          <div className="h-3 w-24 animate-pulse rounded bg-muted" />
          <div className="h-4 w-40 animate-pulse rounded bg-muted" />
        </div>
      ))}
    </section>
  );
}

export default function PaymentDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { merchantId } = useActiveMerchant();
  const payment = useMerchantPayment(slug);

  return (
    <div className="page-layout">
      <Link
        href="/payments"
        className="text-sm font-medium text-primary hover:underline"
      >
        ← Back to payments
      </Link>

      {!merchantId ? (
        <p className="rounded-xl border border-border bg-card px-4 py-10 text-center text-sm text-muted-foreground">
          Select a merchant from the sidebar to view payment details.
        </p>
      ) : payment.isPending ? (
        <PaymentDetailsSkeleton />
      ) : payment.error || !payment.data ? (
        <div className="space-y-3">
          <p role="alert" className="text-sm text-destructive">
            {payment.error
              ? getApiErrorMessage(payment.error)
              : "Payment not found."}
          </p>
          <button
            type="button"
            onClick={() => void payment.refetch()}
            className="cursor-pointer text-sm font-medium text-primary hover:underline"
          >
            Try again
          </button>
        </div>
      ) : (
        <>
          <div>
            <h1 className="page-title">Payment details</h1>
            <p className="mt-1 text-sm text-muted-foreground">
              Transaction information for this merchant payment.
            </p>
          </div>
          <PaymentDetailsCard payment={payment.data} />
          <PaymentMetadataCard metadata={payment.data.metadata} />
        </>
      )}
    </div>
  );
}
