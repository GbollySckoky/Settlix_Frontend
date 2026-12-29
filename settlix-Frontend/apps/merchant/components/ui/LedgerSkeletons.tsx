import { Skeleton } from "@/components/ui/skeleton";

export function LedgerPageSkeleton() {
  return (
    <div className="page-layout" aria-busy="true" aria-label="Loading ledger">
      <div className="space-y-2">
        <Skeleton className="h-8 w-36" />
        <Skeleton className="h-4 w-64 max-w-full" />
      </div>
      <section className="space-y-5 rounded-xl border border-border bg-card p-4 shadow-xs">
        <div className="flex gap-5 border-b border-border pb-3">
          {Array.from({ length: 3 }, (_, index) => <Skeleton key={index} className="h-5 w-20" />)}
        </div>
        <div className="grid grid-cols-6 gap-3 border-b border-border bg-muted px-3 py-3">
          {Array.from({ length: 6 }, (_, index) => <Skeleton key={index} className="h-4 w-20 max-w-full" />)}
        </div>
        {Array.from({ length: 6 }, (_, row) => (
          <div key={row} className="grid grid-cols-6 gap-3 border-b border-border px-3 py-3 last:border-0">
            {Array.from({ length: 6 }, (_, column) => <Skeleton key={column} className="h-4 w-28 max-w-full" />)}
          </div>
        ))}
      </section>
    </div>
  );
}
