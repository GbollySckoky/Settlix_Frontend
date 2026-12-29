import type { MerchantPayment } from "@/lib/interfaces/merchant-interface";

function formatDate(value: string | null) {
  if (!value) return "—";
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? "—"
    : date.toLocaleString("en-GB", { dateStyle: "medium", timeStyle: "short" });
}

function formatAmount(amount: string, currency: string) {
  const numericAmount = Number(amount);
  if (!Number.isFinite(numericAmount)) return `${amount} ${currency}`;

  try {
    return new Intl.NumberFormat("en-NG", {
      style: "currency",
      currency,
    }).format(numericAmount);
  } catch {
    return `${amount} ${currency}`;
  }
}

export default function PaymentDetailsCard({
  payment,
}: {
  payment: MerchantPayment;
}) {
  const fields: Array<[string, string]> = [
    ["Reference", payment.reference],
    ["Status", payment.status],
    ["Amount", formatAmount(payment.amount, payment.currency)],
    ["Gateway", payment.paymentGateway],
    ["Payment method", payment.paymentMethod || "—"],
    ["Payment ID", payment.id],
    ["Merchant ID", payment.merchantId],
    ["Customer ID", payment.customerId || "—"],
    ["Paid at", formatDate(payment.paidAt)],
    ["Expires at", formatDate(payment.expiresAt)],
    ["Created at", formatDate(payment.createdAt)],
    ["Updated at", formatDate(payment.updatedAt)],
  ];

  return (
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
  );
}
