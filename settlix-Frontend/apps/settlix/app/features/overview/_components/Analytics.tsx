import { Skeleton } from "@/components/ui/skeleton";
import { RecordTable } from "@/app/features/overview/_components/RecordView";
import { panel } from "@/app/features/overview/_components/Charts";
import type { AnalyticsProps } from "@/lib/interface/overview-interface";

export default function Analytics({ totals, payments, days }: AnalyticsProps) {
  const data = totals.data;
  const metrics = [
    ["Users", data?.users],
    ["Merchants", data?.merchants],
    ["Payments", data?.transactions],
    ["Successful", data?.successfulPayments],
    ["Failed", data?.failedPayments],
  ] as const;
  return (
    <section className={panel}>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <h2 className="section-title">Payments by currency</h2>
        <span className="text-caption text-muted-foreground">
          Last {days} days
        </span>
      </div>
      <RecordTable
        columns={[
          "Currency",
          "Gross volume",
          "Payments",
          "Successful",
          "Failed",
          "Pending",
          "Customers",
        ]}
        rows={(payments.data ?? []).map((p) => ({
          id: p.currency,
          cells: [
            p.currency,
            Number(p.grossVolume).toLocaleString("en-NG", {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2,
            }),
            ...[
              p.transactions,
              p.successful,
              p.failed,
              p.pending,
              p.customers,
            ].map((n) => n.toLocaleString()),
          ],
        }))}
        loading={payments.isPending}
        error={payments.error}
        retry={() => void payments.refetch()}
      />
      <h2 className="section-title mt-5 border-t pt-5">
        Platform totals · All time
      </h2>
      {totals.error ? (
        <p role="alert" className="py-5 text-center text-sm text-destructive">
          Platform totals unavailable.{" "}
          <button
            className="cursor-pointer font-medium text-primary"
            onClick={() => totals.refetch()}
          >
            Retry
          </button>
        </p>
      ) : (
        <dl className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {metrics.map(([label, value]) => (
            <div key={label}>
              <dt className="text-sm text-muted-foreground">{label}</dt>
              <dd className="mt-1 text-xl font-semibold tabular-nums">
                {totals.isPending ? (
                  <Skeleton className="h-7 w-16" />
                ) : (
                  value?.toLocaleString()
                )}
              </dd>
            </div>
          ))}
        </dl>
      )}
    </section>
  );
}
