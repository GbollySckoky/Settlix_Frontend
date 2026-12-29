import { Skeleton } from "@/components/ui/skeleton";

export function ReconciliationPageSkeleton() {
  return (
    <div className="page-layout" aria-busy="true" aria-label="Loading reconciliations">
      <div className="space-y-2">
        <Skeleton className="h-8 w-48" />
        <Skeleton className="h-4 w-80 max-w-full" />
      </div>
      <section className="grid gap-3 rounded-xl border border-border bg-card p-4 shadow-xs sm:grid-cols-[1fr_auto]">
        <Skeleton className="h-10 w-full" />
        <Skeleton className="h-10 w-36" />
      </section>
      <section className="overflow-hidden rounded-xl border border-border bg-card shadow-xs">
        <div className="grid grid-cols-4 gap-3 border-b border-border bg-muted px-4 py-3">
          {Array.from({ length: 4 }, (_, index) => <Skeleton key={index} className="h-4 w-24 max-w-full" />)}
        </div>
        {Array.from({ length: 5 }, (_, index) => (
          <div key={index} className="grid grid-cols-4 gap-3 border-b border-border px-4 py-4 last:border-0">
            {Array.from({ length: 4 }, (_, cell) => <Skeleton key={cell} className="h-4 w-32 max-w-full" />)}
          </div>
        ))}
      </section>
    </div>
  );
}
