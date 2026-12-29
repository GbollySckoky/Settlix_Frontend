import { Skeleton } from "@/components/ui/skeleton";

export function SettlementPageSkeleton() {
  return (
    <div
      className="page-layout"
      aria-busy="true"
      aria-label="Loading settlements"
    >
      <div className="space-y-2">
        <Skeleton className="h-8 w-40" />
        <Skeleton className="h-4 w-72 max-w-full" />
      </div>
      <section className="rounded-xl border border-border bg-card p-4 shadow-xs">
        <Skeleton className="h-5 w-52" />
        <Skeleton className="mt-2 h-4 w-96 max-w-full" />
        <Skeleton className="mt-4 h-10 w-36" />
      </section>
      <section className="overflow-x-auto rounded-xl border border-border bg-card shadow-xs">
        <div className="grid min-w-[64rem] grid-cols-8 gap-3 border-b border-border bg-muted px-4 py-3">
          {Array.from({ length: 8 }, (_, cell) => (
            <Skeleton key={cell} className="h-4 w-24 max-w-full" />
          ))}
        </div>
        {Array.from({ length: 5 }, (_, row) => (
          <div
            key={row}
            className="grid min-w-[64rem] grid-cols-8 gap-3 border-b border-border px-4 py-4 last:border-0"
          >
            {Array.from({ length: 8 }, (_, cell) => (
              <Skeleton key={cell} className="h-4 w-32 max-w-full" />
            ))}
          </div>
        ))}
      </section>
    </div>
  );
}

export function SettlementDetailSkeleton() {
  return (
    <div
      className="page-layout"
      aria-busy="true"
      aria-label="Loading settlement"
    >
      <Skeleton className="h-4 w-36" />
      <Skeleton className="h-8 w-56" />
      <section className="grid gap-4 rounded-xl border border-border bg-card p-5 shadow-xs sm:grid-cols-3">
        {Array.from({ length: 9 }, (_, index) => (
          <Skeleton key={index} className="h-12 w-full" />
        ))}
      </section>
      <section className="overflow-hidden rounded-xl border border-border bg-card p-4 shadow-xs">
        <Skeleton className="h-5 w-40" />
        <Skeleton className="mt-4 h-32 w-full" />
      </section>
    </div>
  );
}
