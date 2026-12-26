"use client";
import { Suspense } from "react";
import { useParams } from "next/navigation";
import { Skeleton } from "@/components/ui/skeleton";
import { PrivateRoutes } from "@/lib/constants/route";
import { useMerchantUser } from "@/lib/hook/useMerchantUser";
import {
  RecordDetails,
  dateTime,
} from "@/app/features/overview/_components/RecordView";
import AccessControl from "@/app/features/overview/_components/AccessControl";
function Member() {
  const { slug } = useParams<{ slug: string }>();
  const { data, error, isPending, refetch } = useMerchantUser(slug);
  return (
    <RecordDetails
      title="Merchant user"
      route={PrivateRoutes.merchants}
      backLabel="merchants"
      loading={isPending}
      error={error}
      retry={() => void refetch()}
      fields={
        data
          ? {
              Name: data.firstName + " " + data.lastName,
              Email: data.email,
              "Email verified": data.emailVerified ? "Yes" : "No",
              Status: data.isSuspended ? "Suspended" : "Active",
              "User ID": data.id,
              Created: dateTime(data.createdAt),
            }
          : {}
      }
    >
      {data && (
        <AccessControl
          kind="user"
          id={data.id}
          name={data.email}
          suspended={data.isSuspended}
        />
      )}
    </RecordDetails>
  );
}
export default function MemberPage() {
  return (
    <Suspense fallback={<Skeleton className="m-6 h-80" />}>
      <Member />
    </Suspense>
  );
}
