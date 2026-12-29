import { Skeleton } from "@/components/ui/skeleton";

export function RefundPageSkeleton() {
  return (
    <div className="page-layout" aria-busy="true" aria-label="Loading refunds">
      <div className="space-y-2">
        <Skeleton className="h-8 w-32" />
        <Skeleton className="h-4 w-80 max-w-full" />
      </div>
      <section className="rounded-xl border border-border bg-card p-4 shadow-xs">
        <Skeleton className="h-5 w-44" />
        <Skeleton className="mt-2 h-4 w-96 max-w-full" />
        <Skeleton className="mt-4 h-10 w-32" />
      </section>
      <section className="overflow-x-auto rounded-xl border border-border bg-card shadow-xs">
        <div className="grid min-w-[56rem] grid-cols-7 gap-3 border-b border-border bg-muted px-4 py-3">
          {Array.from({ length: 7 }, (_, cell) => (
            <Skeleton key={cell} className="h-4 w-24 max-w-full" />
          ))}
        </div>
        {Array.from({ length: 5 }, (_, row) => (
          <div
            key={row}
            className="grid min-w-[56rem] grid-cols-7 gap-3 border-b border-border px-4 py-4 last:border-0"
          >
            {Array.from({ length: 7 }, (_, cell) => (
              <Skeleton key={cell} className="h-4 w-32 max-w-full" />
            ))}
          </div>
        ))}
      </section>
    </div>
  );
}

export function RefundDetailSkeleton() {
  return (
    <div className="page-layout" aria-busy="true" aria-label="Loading refund">
      <Skeleton className="h-4 w-32" />
      <Skeleton className="h-8 w-48" />
      <section className="grid gap-4 rounded-xl border border-border bg-card p-5 shadow-xs sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 9 }, (_, index) => (
          <Skeleton key={index} className="h-12 w-full" />
        ))}
      </section>
      <section className="rounded-xl border border-border bg-card p-4 shadow-xs">
        <Skeleton className="h-10 w-40" />
      </section>
    </div>
  );
}
