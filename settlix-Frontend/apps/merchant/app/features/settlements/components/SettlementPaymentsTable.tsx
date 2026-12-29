import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import type { MerchantSettlementPayment } from "@/lib/interfaces/merchant-interface";

export default function SettlementPaymentsTable({
  payments,
}: {
  payments: MerchantSettlementPayment[];
}) {
  return (
    <section className="overflow-hidden rounded-xl border border-border bg-card shadow-xs">
      <div className="border-b border-border px-4 py-4 sm:px-5">
        <h2 className="font-semibold">Payments in this batch</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Payments included in the recorded settlement.
        </p>
      </div>
      <Table aria-label="Settlement payments">
        <TableHeader className="bg-muted">
          <TableRow>
            <TableHead>Payment ID</TableHead>
            <TableHead>Reference</TableHead>
            <TableHead>Amount</TableHead>
            <TableHead>Currency</TableHead>
            <TableHead>Status</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {payments.length ? (
            payments.map((payment) => (
              <TableRow key={payment.id}>
                <TableCell
                  className="max-w-64 truncate font-mono text-xs"
                  title={payment.id}
                >
                  {payment.id}
                </TableCell>
                <TableCell className="font-mono text-xs">
                  {payment.reference || "—"}
                </TableCell>
                <TableCell className="tabular-nums">
                  {payment.amount ?? "—"}
                </TableCell>
                <TableCell>{payment.currency || "—"}</TableCell>
                <TableCell className="capitalize">
                  {payment.status?.replaceAll("_", " ") || "—"}
                </TableCell>
              </TableRow>
            ))
          ) : (
            <TableRow>
              <TableCell
                colSpan={5}
                className="py-10 text-center text-muted-foreground"
              >
                No payment details were returned for this settlement.
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </section>
  );
}
