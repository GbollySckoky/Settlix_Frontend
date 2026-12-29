import Link from "next/link";
import { TableCell, TableRow } from "@/components/ui/table";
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

export default function PaymentRow({ payment }: { payment: MerchantPayment }) {
  return (
    <TableRow>
      <TableCell
        className="max-w-48 truncate font-mono text-xs"
        title={payment.reference}
      >
        {payment.reference}
      </TableCell>
      <TableCell className="whitespace-nowrap">
        {formatAmount(payment.amount, payment.currency)}
      </TableCell>
      <TableCell>
        <span
          className={`rounded-full px-2.5 py-1 text-xs font-semibold capitalize ${payment.status === "success" ? "bg-success-bg text-success" : payment.status === "failed" || payment.status === "declined" ? "bg-destructive/10 text-destructive" : "bg-muted text-muted-foreground"}`}
        >
          {payment.status}
        </span>
      </TableCell>
      <TableCell className="capitalize">{payment.paymentGateway}</TableCell>
      <TableCell className="capitalize">
        {payment.paymentMethod || "—"}
      </TableCell>
      <TableCell>{formatDate(payment.createdAt)}</TableCell>
      <TableCell
        className="max-w-44 truncate font-mono text-xs"
        title={payment.customerId ?? undefined}
      >
        {payment.customerId || "—"}
      </TableCell>
      <TableCell
        className="max-w-48 truncate font-mono text-xs"
        title={payment.id}
      >
        <Link
          href={`/payments/${encodeURIComponent(payment.id)}`}
          className="text-primary hover:underline"
        >
          {payment.id}
        </Link>
      </TableCell>
    </TableRow>
  );
}
