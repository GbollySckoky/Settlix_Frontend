import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Skeleton } from "@/components/ui/skeleton";
import type { MerchantAnalyticsCurrency } from "@/lib/interfaces/merchant-interface";

function currencyVolume(amount: string | number, currency: string) {
  const value = Number(amount);
  if (!Number.isFinite(value)) return String(amount);
  try {
    return new Intl.NumberFormat("en-NG", {
      style: "currency",
      currency,
      maximumFractionDigits: 2,
    }).format(value);
  } catch {
    return `${currency} ${value.toLocaleString("en-NG", { maximumFractionDigits: 2 })}`;
  }
}

function getStatusCounts(row: MerchantAnalyticsCurrency) {
  const grouped = row.statusCounts ?? row.countsByStatus ?? row.counts;
  if (grouped)
    return Object.entries(grouped).sort(([a], [b]) => a.localeCompare(b));

  const excluded = new Set([
    "currency",
    "grossVolume",
    "transactions",
    "total",
    "customers",
  ]);
  return Object.entries(row)
    .filter(
      (entry): entry is [string, number] =>
        !excluded.has(entry[0]) && typeof entry[1] === "number",
    )
    .sort(([a], [b]) => a.localeCompare(b));
}

export default function MerchantAnalyticsTable({
  data,
  isPending,
}: {
  data: MerchantAnalyticsCurrency[];
  isPending: boolean;
}) {
  return (
    <section className="overflow-hidden rounded-xl border border-border bg-card shadow-xs">
      <div className="border-b border-border px-4 py-4 sm:px-5">
        <h2 className="font-semibold">Payments by currency</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Gross volume and payment status counts.
        </p>
      </div>
      <Table aria-label="Merchant payment analytics" aria-busy={isPending}>
        <TableHeader className="bg-muted">
          <TableRow>
            <TableHead>Currency</TableHead>
            <TableHead>Gross volume</TableHead>
            <TableHead>Payment counts by status</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {isPending ? (
            Array.from({ length: 3 }, (_, row) => (
              <TableRow key={row} aria-hidden="true">
                {Array.from({ length: 3 }, (_, cell) => (
                  <TableCell key={cell}>
                    <Skeleton className="h-4 w-32 max-w-full" />
                  </TableCell>
                ))}
              </TableRow>
            ))
          ) : data.length ? (
            data.map((row, index) => {
              const counts = getStatusCounts(row);
              return (
                <TableRow key={`${row.currency}-${index}`}>
                  <TableCell className="font-semibold">
                    {row.currency}
                  </TableCell>
                  <TableCell className="font-medium tabular-nums">
                    {currencyVolume(row.grossVolume, row.currency)}
                  </TableCell>
                  <TableCell className="whitespace-normal">
                    {counts.length ? (
                      <div className="flex flex-wrap gap-2">
                        {counts.map(([status, count]) => (
                          <span
                            key={status}
                            className="rounded-md bg-muted px-2 py-1 text-xs capitalize tabular-nums"
                          >
                            {status.replaceAll("_", " ")}:{" "}
                            {count.toLocaleString()}
                          </span>
                        ))}
                      </div>
                    ) : (
                      "—"
                    )}
                  </TableCell>
                </TableRow>
              );
            })
          ) : (
            <TableRow>
              <TableCell
                colSpan={3}
                className="py-10 text-center text-muted-foreground"
              >
                No payment analytics found for this period.
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </section>
  );
}
