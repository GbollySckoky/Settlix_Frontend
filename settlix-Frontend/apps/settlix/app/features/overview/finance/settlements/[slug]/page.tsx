"use client";
import { useParams } from "next/navigation";
import { Suspense } from "react";
import useSettlement from "@/lib/hook/useSettlement";
import { PrivateRoutes } from "@/lib/constants/route";
import {
  RecordDetails,
  recordLink,
  dateTime,
} from "@/app/features/overview/_components/RecordView";
import { Skeleton } from "@/components/ui/skeleton";

function SettlementDetails() {
  const { slug } = useParams<{ slug: string }>();
  const { data: item, isPending, error, refetch } = useSettlement(slug);
  const amount = (value: string) => item?.currency + " " + value;
  return (
    <RecordDetails
      title="Settlement"
      route={PrivateRoutes.settlements}
      loading={isPending}
      error={error}
      retry={() => void refetch()}
      fields={
        item
          ? {
              Reference: item.reference,
              "Gross amount": amount(item.grossAmount),
              Fees: amount(item.feeAmount),
              "Net amount": amount(item.netAmount),
              "Received amount":
                item.receivedAmount === null
                  ? null
                  : amount(item.receivedAmount),
              "Reported at": dateTime(item.reportedAt),
              "Reported by": recordLink(
                PrivateRoutes.merchantUsers,
                item.reportedById,
              ),
              "Created by": recordLink(
                PrivateRoutes.merchantUsers,
                item.createdById,
              ),
              Status: item.status.replaceAll("_", " "),
              Gateway: item.gateway,
              "Merchant ID": recordLink(
                PrivateRoutes.merchants,
                item.merchantId,
              ),
              "Settlement ID": item.id,
              Created: dateTime(item.createdAt),
            }
          : {}
      }
    />
  );
}
export default function SettlementPage() {
  return (
    <Suspense fallback={<Skeleton className="m-6 h-80" />}>
      <SettlementDetails />
    </Suspense>
  );
}
