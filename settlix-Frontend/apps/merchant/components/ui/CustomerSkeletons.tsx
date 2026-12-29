import { Skeleton } from "@/components/ui/skeleton";
import { TableCell, TableRow } from "@/components/ui/table";

export function CustomerRowsSkeleton() {
  return Array.from({ length: 6 }, (_, index) => (
    <TableRow aria-hidden="true" key={index}>
      {["w-36", "w-44", "w-32", "w-32", "w-28", "w-28"].map((width, cell) => (
        <TableCell key={cell} className="py-4">
          <Skeleton className={`h-4 ${width}`} />
        </TableCell>
      ))}
    </TableRow>
  ));
}

export function CustomerListSkeleton() {
  return (
    <div className="page-layout" aria-busy="true" aria-label="Loading customers">
      <div className="space-y-2">
        <Skeleton className="h-8 w-40" />
        <Skeleton className="h-4 w-72 max-w-full" />
      </div>
      <div className="space-y-4 rounded-xl border border-border bg-card p-4 shadow-xs">
        <div className="flex flex-wrap gap-3">
          <Skeleton className="h-10 w-64 max-w-full" />
          <Skeleton className="h-10 w-24" />
        </div>
        <div className="overflow-hidden rounded-lg border border-border">
          <div className="grid grid-cols-6 gap-3 border-b border-border bg-muted px-3 py-3">
            {Array.from({ length: 6 }, (_, index) => (
              <Skeleton key={index} className="h-4 w-20 max-w-full" />
            ))}
          </div>
          {Array.from({ length: 6 }, (_, index) => (
            <div key={index} className="grid grid-cols-6 gap-3 border-b border-border px-3 py-4 last:border-0">
              {Array.from({ length: 6 }, (_, cell) => (
                <Skeleton key={cell} className="h-4 w-28 max-w-full" />
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function CustomerDetailsSkeleton() {
  return (
    <div className="page-layout" aria-busy="true" aria-label="Loading customer details">
      <Skeleton className="h-4 w-36" />
      <div className="space-y-2">
        <Skeleton className="h-8 w-56" />
        <Skeleton className="h-4 w-72 max-w-full" />
      </div>
      <section className="grid gap-5 rounded-xl border border-border bg-card p-5 shadow-xs sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }, (_, index) => (
          <div key={index} className="space-y-2">
            <Skeleton className="h-3 w-20" />
            <Skeleton className="h-5 w-40 max-w-full" />
          </div>
        ))}
      </section>
    </div>
  );
}
