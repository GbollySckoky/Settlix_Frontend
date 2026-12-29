"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { SettlementDetailSkeleton } from "@/components/ui/SettlementSkeletons";
import { getApiErrorMessage } from "@/lib/api";
import { useActiveMerchant } from "@/lib/hooks/useActiveMerchant";
import { useMerchantMe } from "@/lib/hooks/useMerchantManagement";
import {
  useReportSettlementReceipt,
  useSettlement,
} from "@/lib/hooks/useSettlements";
import type { MerchantMemberRole } from "@/lib/interfaces/merchant-interface";
import ReportSettlementReceiptForm from "../components/ReportSettlementReceiptForm";
import SettlementPaymentsTable from "../components/SettlementPaymentsTable";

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

export default function SettlementDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { merchantId } = useActiveMerchant();
  const settlement = useSettlement(slug);
  const me = useMerchantMe(merchantId);
  const reportReceipt = useReportSettlementReceipt(slug);
  const memberRole = me.data
    ? typeof me.data.role === "number"
      ? roles[me.data.role]
      : me.data.role
    : undefined;
  const canReportReceipt = memberRole === "OWNER" || memberRole === "FINANCE";

  if (merchantId && settlement.isPending) return <SettlementDetailSkeleton />;
  if (!merchantId)
    return (
      <div className="page-layout">
        <Link
          href="/settlements"
          className="text-sm font-medium text-primary hover:underline"
        >
          ← Back to settlements
        </Link>
        <p className="rounded-xl border border-border bg-card px-4 py-10 text-center text-sm text-muted-foreground">
          Select a merchant from the sidebar to view settlement details.
        </p>
      </div>
    );
  if (settlement.error || !settlement.data)
    return (
      <div className="page-layout">
        <Link
          href="/settlements"
          className="text-sm font-medium text-primary hover:underline"
        >
          ← Back to settlements
        </Link>
        <p role="alert" className="text-sm text-destructive">
          {settlement.error
            ? getApiErrorMessage(settlement.error)
            : "Settlement not found."}
        </p>
        <button
          type="button"
          onClick={() => void settlement.refetch()}
          className="w-fit cursor-pointer text-sm font-medium text-primary hover:underline"
        >
          Try again
        </button>
      </div>
    );

  const item = settlement.data;
  const amount = (value: string | null) =>
    value === null ? "—" : `${item.currency} ${value}`;
  const fields: Array<[string, string]> = [
    ["Reference", item.reference],
    ["Status", item.status.replaceAll("_", " ")],
    ["Gateway", item.gateway],
    ["Gross amount", amount(item.grossAmount)],
    ["Fees", amount(item.feeAmount)],
    ["Net amount", amount(item.netAmount)],
    ["Received amount", amount(item.receivedAmount)],
    ["Reported at", formatDate(item.reportedAt)],
    ["Created", formatDate(item.createdAt)],
    ["Settlement ID", item.id],
  ];

  return (
    <div className="page-layout">
      <Link
        href="/settlements"
        className="text-sm font-medium text-primary hover:underline"
      >
        ← Back to settlements
      </Link>
      <div>
        <h1 className="page-title">Settlement details</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Review this batch and report the received amount.
        </p>
      </div>
      <section className="grid gap-4 rounded-xl border border-border bg-card p-5 shadow-xs sm:grid-cols-2 lg:grid-cols-3">
        {fields.map(([label, value]) => (
          <div key={label} className="min-w-0">
            <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
              {label}
            </p>
            <p className="mt-1 break-words text-sm font-semibold capitalize">
              {value}
            </p>
          </div>
        ))}
      </section>
      {canReportReceipt && (
        <ReportSettlementReceiptForm
          isPending={reportReceipt.isPending}
          onReport={(receivedAmount) =>
            reportReceipt.mutateAsync(receivedAmount)
          }
        />
      )}
      <SettlementPaymentsTable payments={item.payments ?? []} />
    </div>
  );
}
