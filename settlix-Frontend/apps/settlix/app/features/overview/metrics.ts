import type { Merchant } from "@/lib/interface/merchant-interface";
import type {
  Payment,
  Check,
  Owner,
  Summary,
} from "@/lib/interface/overview-interface";
export const money = (amount: number) =>
  "₦" + amount.toLocaleString("en-NG", { maximumFractionDigits: 2 });
export const rate = (success: number, total: number) =>
  total ? ((100 * success) / total).toFixed(1) + "%" : "—";
export const gatewayName = (key: string) =>
  key[0]?.toUpperCase() + key.slice(1);
export function summarize(
  dates: Date[],
  payments: Payment[],
  checks: Check[],
  merchants: Merchant[],
  users: Owner[],
): Summary {
  const buckets = dates.map((date) => ({
    date,
    values: new Map<string, number>(),
    total: 0,
  }));
  const byDate = new Map(buckets.map((day) => [day.date.toDateString(), day]));
  const names = new Map(
    users.map((u) => [u.id, [u.firstName, u.lastName].join(" ").trim()]),
  );
  const rows = new Map(
    merchants.map((m) => [
      m.id,
      {
        id: m.id,
        name: m.businessName,
        owner: names.get(m.createdById) || "—",
        payments: 0,
        successful: 0,
        volume: 0,
        unmatched: 0,
      },
    ]),
  );
  let volume = 0,
    successful = 0,
    unmatched = 0,
    review = 0;
  const gateways = new Set<string>();
  for (const p of payments) {
    if (p.currency !== "NGN") continue;
    const row = rows.get(p.merchantId);
    if (row) row.payments++;
    if (p.status !== "success") continue;
    const amount = Math.round(Number(p.amount) * 100);
    if (row) {
      row.volume += amount;
      row.successful++;
    }
    volume += amount;
    successful++;
    const bucket = byDate.get(new Date(p.createdAt).toDateString());
    const key = p.paymentGateway?.toLowerCase() || "other";
    gateways.add(key);
    if (bucket) {
      bucket.values.set(key, (bucket.values.get(key) ?? 0) + amount);
      bucket.total += amount;
    }
  }
  for (const c of checks) {
    if (c.expectedCurrency !== "NGN") continue;
    unmatched++;
    review += Math.round(Number(c.expectedAmount) * 100);
    const row = rows.get(c.merchantId);
    if (row) row.unmatched++;
  }
  return {
    buckets,
    gateways: [...gateways],
    volume: volume / 100,
    successful,
    unmatched,
    review: review / 100,
    total: payments.filter((p) => p.currency === "NGN").length,
    active: merchants.filter((m) => m.status === "ACTIVE").length,
    rows: [...rows.values()].sort(
      (a, b) => b.volume - a.volume || b.payments - a.payments,
    ),
  };
}

export const columns = [
  "Merchant",
  "Merchant ID",
  "Owner",
  "Payments",
  "Successful volume",
  "Success rate",
  "Unmatched",
];
export function download(rows: Summary["rows"], days: number) {
  const cells = [
    columns.map((c) =>
      c === "Successful volume" ? "Successful volume (NGN)" : c,
    ),
    ...rows.map((r) => [
      r.name,
      r.id,
      r.owner,
      r.payments,
      r.volume / 100,
      rate(r.successful, r.payments),
      r.unmatched,
    ]),
  ];
  const csv = cells
    .map((line) =>
      line
        .map((value) => {
          const s = String(value);
          return (
            '"' +
            (/^\s*[=+@-]/.test(s) ? "'" : "") +
            s.replaceAll('"', '""') +
            '"'
          );
        })
        .join(","),
    )
    .join("\r\n");
  const link = document.createElement("a");
  link.href = URL.createObjectURL(
    new Blob(["\uFEFF", csv], { type: "text/csv;charset=utf-8" }),
  );
  link.download = "merchant-activity-" + days + "d.csv";
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 1000);
}
