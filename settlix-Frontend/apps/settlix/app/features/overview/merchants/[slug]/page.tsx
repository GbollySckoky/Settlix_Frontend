"use client";
import { useParams } from "next/navigation";
import MerchantActivity from "@/app/features/overview/_components/MerchantActivity";
import { Suspense } from "react";
import useMerchant from "@/lib/hook/useMerchant";
import { PrivateRoutes } from "@/lib/constants/route";
import {
  RecordDetails,
  recordLink,
  dateTime,
} from "@/app/features/overview/_components/RecordView";
import { Skeleton } from "@/components/ui/skeleton";

function MerchantDetails() {
  const { slug } = useParams<{ slug: string }>();
  const { data: item, isPending, error, refetch } = useMerchant(slug);
  return (
    <RecordDetails
      title="Merchant"
      route={PrivateRoutes.merchants}
      loading={isPending}
      error={error}
      retry={() => void refetch()}
      fields={
        item
          ? {
              "Business name": item.businessName,
              Status: item.status,
              "Merchant ID": item.id,
              "Created by": recordLink(
                PrivateRoutes.merchantUsers,
                item.createdById,
              ),
              Country: item.country,
              Website: item.website,
              Created: dateTime(item.createdAt),
            }
          : {}
      }
    >
      {item && <MerchantActivity key={slug} merchant={item} />}
    </RecordDetails>
  );
}
export default function MerchantPage() {
  return (
    <Suspense fallback={<Skeleton className="m-6 h-80" />}>
      <MerchantDetails />
    </Suspense>
  );
}
