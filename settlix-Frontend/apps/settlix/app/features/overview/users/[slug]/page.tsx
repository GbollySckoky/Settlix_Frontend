"use client";

import { use } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CustomerDetailsSkeleton } from "@/components/ui/CustomerSkeletons";
import CustomerError from "@/app/features/overview/users/_components/CustomerError";
import useCustomer from "@/lib/hook/useCustomer";
import { PrivateRoutes } from "@/lib/constants/route";

export default function UserDetailsPage({ params }: PageProps<"/users/[slug]">) {
  const { slug } = use(params);
  const query = useSearchParams().toString();
  const { data: user, isPending, error, refetch } = useCustomer(slug);
  return (
    <div className="space-y-5 px-4 py-6 text-foreground sm:px-6 xl:px-9">
      <Link
        href={PrivateRoutes.users + (query ? "?" + query : "")}
        className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline"
      >
        <ArrowLeft size={16} />
        Back to users
      </Link>
      <h1 className="text-[27px] font-bold tracking-tight">User details</h1>
      <Card className="max-w-4xl border-border shadow-xs">
        {isPending ? (
          <CustomerDetailsSkeleton />
        ) : error ? (
          <CustomerError error={error} retry={() => void refetch()} />
        ) : (
          user && (
            <>
              <CardHeader className="flex items-center gap-4">
                <span
                  aria-hidden="true"
                  className="grid size-14 shrink-0 place-items-center rounded-full bg-secondary font-bold text-primary uppercase"
                >
                  {user.firstName?.[0]}
                  {user.lastName?.[0]}
                </span>
                <CardTitle className="text-xl wrap-anywhere">
                  {[user.firstName, user.lastName].filter(Boolean).join(" ") ||
                    user.email}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <dl className="grid gap-6 border-t border-border pt-6 text-sm sm:grid-cols-2">
                  {[
                    ["Email address", user.email],
                    ["Phone", user.phone],
                    ["Customer ID", user.id],
                    ["Merchant ID", user.merchantId],
                    [
                      "Created",
                      new Date(user.createdAt).toLocaleString("en-GB", {
                        dateStyle: "medium",
                        timeStyle: "short",
                      }),
                    ],
                  ].map(([label, value]) => (
                    <div key={label}>
                      <dt className="text-xs text-muted-foreground">{label}</dt>
                      <dd className="mt-2 font-medium wrap-anywhere">
                        {value || "—"}
                      </dd>
                    </div>
                  ))}
                </dl>
              </CardContent>
            </>
          )
        )}
      </Card>
    </div>
  );
}
