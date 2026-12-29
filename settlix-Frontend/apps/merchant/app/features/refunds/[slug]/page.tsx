"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { RefundDetailSkeleton } from "@/components/ui/RefundSkeletons";
import { getApiErrorMessage } from "@/lib/api";
import { useActiveMerchant } from "@/lib/hooks/useActiveMerchant";
import { useMerchantMe } from "@/lib/hooks/useMerchantManagement";
import { useRefund, useRefreshRefund } from "@/lib/hooks/useRefunds";
import type { MerchantMemberRole } from "@/lib/interfaces/merchant-interface";

const roles: MerchantMemberRole[] = [
  "OWNER",
  "ADMIN",
  "DEVELOPER",
  "FINANCE",
  "VIEWER",
];

function formatDate(value?: string | null) {
  if (!value) return "—";
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? "—"
    : date.toLocaleString("en-GB", { dateStyle: "medium", timeStyle: "short" });
}

export default function RefundDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { merchantId } = useActiveMerchant();
  const refund = useRefund(slug);
  const me = useMerchantMe(merchantId);
  const refresh = useRefreshRefund(slug);
  const role = me.data
    ? typeof me.data.role === "number"
      ? roles[me.data.role]
      : me.data.role
    : undefined;
  const canRefresh = role === "OWNER";

  if (merchantId && refund.isPending) return <RefundDetailSkeleton />;
  if (!merchantId)
    return (
      <div className="page-layout">
        <Link
          href="/refunds"
          className="text-sm font-medium text-primary hover:underline"
        >
          ← Back to refunds
        </Link>
        <p className="rounded-xl border border-border bg-card px-4 py-10 text-center text-sm text-muted-foreground">
          Select a merchant from the sidebar to view refund details.
        </p>
      </div>
    );
  if (refund.error || !refund.data)
    return (
      <div className="page-layout">
        <Link
          href="/refunds"
          className="text-sm font-medium text-primary hover:underline"
        >
          ← Back to refunds
        </Link>
        <p role="alert" className="text-sm text-destructive">
          {refund.error
            ? getApiErrorMessage(refund.error)
            : "Refund not found."}
        </p>
        <button
          type="button"
          onClick={() => void refund.refetch()}
          className="w-fit cursor-pointer text-sm font-medium text-primary hover:underline"
        >
          Try again
        </button>
      </div>
    );

  const item = refund.data;
  const fields: Array<[string, string]> = [
    ["Status", item.status],
    ["Payment ID", item.paymentId],
    ["Amount", `${item.currency ? `${item.currency} ` : ""}${item.amount}`],
    ["Reason", item.reason],
    ["Attempt reference", item.attemptReference || "—"],
    ["Transaction reference", item.transactionReference || "—"],
    ["Provider refund ID", item.providerRefundId || "—"],
    ["Requested by", item.requestedById],
    ["Created", formatDate(item.createdAt)],
    ["Updated", formatDate(item.updatedAt)],
    ["Refund ID", item.id],
  ];

  return (
    <div className="page-layout">
      <Link
        href="/refunds"
        className="text-sm font-medium text-primary hover:underline"
      >
        ← Back to refunds
      </Link>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="page-title">Refund details</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Inspect the request and current gateway status.
          </p>
        </div>
        {canRefresh && (
          <button
            type="button"
            disabled={refresh.isPending}
            onClick={() => refresh.mutate()}
            className="h-9 cursor-pointer rounded-lg border border-border bg-card px-3 text-sm font-medium hover:bg-muted disabled:cursor-wait disabled:opacity-60"
          >
            {refresh.isPending ? "Checking…" : "Refresh gateway status"}
          </button>
        )}
      </div>
      <section className="grid gap-4 rounded-xl border border-border bg-card p-5 shadow-xs sm:grid-cols-2 lg:grid-cols-3">
        {fields.map(([label, value]) => (
          <div key={label} className="min-w-0">
            <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
              {label}
            </p>
            <p className="mt-1 break-words text-sm font-semibold">{value}</p>
          </div>
        ))}
      </section>
    </div>
  );
}
