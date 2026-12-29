import type { Customer } from "@/lib/interfaces/merchant-interface";

function formatDate(value?: string | null) {
  if (!value) return "—";
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? "—"
    : date.toLocaleString("en-GB", { dateStyle: "medium", timeStyle: "short" });
}

export default function CustomerDetailsCard({
  customer,
}: {
  customer: Customer;
}) {
  const fields = [
    ["Email", customer.email || "—"],
    ["Phone", customer.phone || "—"],
    ["Customer ID", customer.id],
    ["Merchant ID", customer.merchantId],
    ["Created", formatDate(customer.createdAt)],
    ["Updated", formatDate(customer.updatedAt)],
  ];

  return (
    <section className="grid gap-x-6 gap-y-5 rounded-xl border border-border bg-card p-5 shadow-xs sm:grid-cols-2 lg:grid-cols-3">
      {fields.map(([label, value]) => (
        <div key={label} className="min-w-0">
          <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
            {label}
          </p>
          <p
            className={`mt-1 break-all text-sm font-semibold ${label.includes("ID") ? "font-mono text-xs" : ""}`}
          >
            {value}
          </p>
        </div>
      ))}
    </section>
  );
}
