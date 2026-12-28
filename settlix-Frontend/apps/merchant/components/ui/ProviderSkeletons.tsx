import { Skeleton } from "@/components/ui/skeleton";

export function ProviderPageSkeleton() {
  return (
    <div className="page-layout" aria-busy="true" aria-label="Loading providers">
      <div className="space-y-2">
        <Skeleton className="h-8 w-40" />
        <Skeleton className="h-4 w-72 max-w-full" />
      </div>
      <section className="rounded-xl border border-border bg-card p-4 shadow-xs">
        <Skeleton className="h-5 w-48" />
        <div className="mt-4 flex gap-3">
          <Skeleton className="h-10 w-64 max-w-full" />
          <Skeleton className="h-10 w-28" />
        </div>
      </section>
      <section className="overflow-hidden rounded-xl border border-border bg-card shadow-xs">
        <div className="grid grid-cols-4 gap-3 border-b border-border bg-muted px-3 py-3">
          {Array.from({ length: 4 }, (_, index) => <Skeleton key={index} className="h-4 w-24 max-w-full" />)}
        </div>
        {Array.from({ length: 4 }, (_, row) => (
          <div key={row} className="grid grid-cols-4 gap-3 border-b border-border px-3 py-4 last:border-0">
            {Array.from({ length: 4 }, (_, column) => <Skeleton key={column} className="h-4 w-28 max-w-full" />)}
          </div>
        ))}
      </section>
    </div>
  );
}
