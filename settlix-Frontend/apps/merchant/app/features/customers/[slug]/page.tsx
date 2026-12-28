"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { CustomerDetailsSkeleton } from "@/components/ui/CustomerSkeletons";
import { getApiErrorMessage } from "@/lib/api";
import { useCustomer } from "@/lib/hooks/useCustomers";
import { useActiveMerchant } from "@/lib/hooks/useActiveMerchant";

function formatDate(value: string) {
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? "—"
    : date.toLocaleString("en-GB", { dateStyle: "medium", timeStyle: "short" });
}

export default function CustomerDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { merchantId } = useActiveMerchant();
  const customer = useCustomer(slug);

  if (!merchantId) {
    return (
      <div className="page-layout">
        <Link href="/customers" className="text-sm font-medium text-primary hover:underline">← Back to customers</Link>
        <section className="rounded-xl border border-border bg-card p-5 text-sm text-muted-foreground shadow-xs">
          Select a merchant from the sidebar to view its customer.
        </section>
      </div>
    );
  }

  if (customer.isPending) return <CustomerDetailsSkeleton />;

  if (customer.error || !customer.data) {
    return (
      <div className="page-layout">
        <Link href="/customers" className="text-sm font-medium text-primary hover:underline">← Back to customers</Link>
        <section className="rounded-xl border border-border bg-card p-5 shadow-xs">
          <p role="alert" className="text-sm text-destructive">
            {customer.error ? getApiErrorMessage(customer.error) : "Customer not found."}
          </p>
          <button type="button" onClick={() => void customer.refetch()} className="mt-3 cursor-pointer text-sm font-medium text-primary hover:underline">Try again</button>
        </section>
      </div>
    );
  }

  const fullName = [customer.data.firstName, customer.data.lastName].filter(Boolean).join(" ") || "Customer";
  const fields = [
    ["Email", customer.data.email || "—"],
    ["Phone", customer.data.phone || "—"],
    ["Customer ID", customer.data.id],
    ["Merchant ID", customer.data.merchantId],
    ["Created", formatDate(customer.data.createdAt)],
  ];

  return (
    <div className="page-layout">
      <Link href="/customers" className="text-sm font-medium text-primary hover:underline">← Back to customers</Link>
      <div>
        <h1 className="page-title">{fullName}</h1>
        <p className="mt-1 text-sm text-muted-foreground">Customer details for the selected merchant.</p>
      </div>
      <section className="grid gap-x-6 gap-y-5 rounded-xl border border-border bg-card p-5 shadow-xs sm:grid-cols-2 lg:grid-cols-3">
        {fields.map(([label, value]) => (
          <div key={label} className="min-w-0">
            <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">{label}</p>
            <p className={`mt-1 break-all text-sm font-semibold ${label.includes("ID") ? "font-mono text-xs" : ""}`}>{value}</p>
          </div>
        ))}
      </section>
    </div>
  );
}
