import { Skeleton } from "@/components/ui/skeleton";

export function OverviewSkeleton() {
  return (
    <div
      className="page-layout"
      aria-busy="true"
      aria-label="Loading dashboard"
    >
      <Skeleton className="h-8 w-40" />
      <section className="rounded-xl border border-border bg-card p-4 shadow-xs">
        <div className="flex flex-wrap gap-3">
          <Skeleton className="h-10 w-52" />
          <Skeleton className="h-10 w-52" />
          <Skeleton className="h-10 w-24" />
        </div>
      </section>
      <section className="overflow-hidden rounded-xl border border-border bg-card shadow-xs">
        <div className="grid grid-cols-3 gap-3 border-b border-border bg-muted px-4 py-3">
          {Array.from({ length: 3 }, (_, index) => (
            <Skeleton key={index} className="h-4 w-28" />
          ))}
        </div>
        {Array.from({ length: 4 }, (_, row) => (
          <div
            key={row}
            className="grid grid-cols-3 gap-3 border-b border-border px-4 py-4 last:border-0"
          >
            {Array.from({ length: 3 }, (_, cell) => (
              <Skeleton key={cell} className="h-4 w-40 max-w-full" />
            ))}
          </div>
        ))}
      </section>
      {Array.from({ length: 2 }, (_, section) => (
        <section
          key={section}
          className="overflow-hidden rounded-xl border border-border bg-card shadow-xs"
        >
          <div className="space-y-2 border-b border-border px-4 py-4">
            <Skeleton className="h-5 w-40" />
            <Skeleton className="h-4 w-64 max-w-full" />
          </div>
          <div className="flex gap-3 border-b border-border p-4">
            <Skeleton className="h-10 flex-1" />
            <Skeleton className="h-10 w-28" />
          </div>
          <div className="grid grid-cols-4 gap-3 border-b border-border bg-muted px-4 py-3">
            {Array.from({ length: 4 }, (_, index) => (
              <Skeleton key={index} className="h-4 w-24 max-w-full" />
            ))}
          </div>
          {Array.from({ length: 3 }, (_, row) => (
            <div
              key={row}
              className="grid grid-cols-4 gap-3 border-b border-border px-4 py-4 last:border-0"
            >
              {Array.from({ length: 4 }, (_, cell) => (
                <Skeleton key={cell} className="h-4 w-32 max-w-full" />
              ))}
            </div>
          ))}
        </section>
      ))}
    </div>
  );
}
