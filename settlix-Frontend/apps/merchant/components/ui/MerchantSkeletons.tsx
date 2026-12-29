import { Skeleton } from "@/components/ui/skeleton";
import { TableCell, TableRow } from "@/components/ui/table";

export function MerchantRowsSkeleton() {
  return Array.from({ length: 6 }, (_, row) => (
    <TableRow aria-hidden="true" key={row}>
      {["w-32", "w-40", "w-24", "w-36", "w-20", "w-24"].map((width, column) => (
        <TableCell key={column} className="py-4">
          <Skeleton className={`h-4 ${width}`} />
        </TableCell>
      ))}
    </TableRow>
  ));
}

export function MerchantMemberRowsSkeleton() {
  return Array.from({ length: 3 }, (_, row) => (
    <TableRow aria-hidden="true" key={row}>
      {["w-32", "w-40", "w-20", "w-24", "w-8"].map((width, column) => (
        <TableCell key={column} className="py-4">
          <Skeleton className={`h-4 ${width}`} />
        </TableCell>
      ))}
    </TableRow>
  ));
}

export function MerchantListSkeleton() {
  return (
    <div
      className="page-layout"
      aria-busy="true"
      aria-label="Loading merchants"
    >
      <div className="flex items-end justify-between gap-4">
        <div className="space-y-2">
          <Skeleton className="h-8 w-40" />
          <Skeleton className="h-4 w-64 max-w-full" />
        </div>
        <Skeleton className="h-10 w-32" />
      </div>
      <div className="overflow-hidden rounded-xl border border-border bg-card shadow-xs">
        <div className="grid grid-cols-6 gap-3 border-b border-border bg-muted px-3 py-3">
          {Array.from({ length: 6 }, (_, index) => (
            <Skeleton key={index} className="h-4 w-20 max-w-full" />
          ))}
        </div>
        {Array.from({ length: 6 }, (_, row) => (
          <div
            key={row}
            className="grid grid-cols-6 gap-3 border-b border-border px-3 py-4 last:border-0"
          >
            {Array.from({ length: 6 }, (_, column) => (
              <Skeleton key={column} className="h-4 w-28 max-w-full" />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export function MerchantDetailsSkeleton() {
  return (
    <div
      className="page-layout"
      aria-busy="true"
      aria-label="Loading merchant details"
    >
      <Skeleton className="h-4 w-36" />
      <div className="space-y-2">
        <Skeleton className="h-8 w-52" />
        <Skeleton className="h-4 w-72 max-w-full" />
      </div>
      <section className="grid gap-5 rounded-xl border border-border bg-card p-5 shadow-xs sm:grid-cols-3">
        {Array.from({ length: 3 }, (_, index) => (
          <div key={index} className="space-y-2">
            <Skeleton className="h-3 w-20" />
            <Skeleton className="h-5 w-40 max-w-full" />
          </div>
        ))}
      </section>
      <section className="overflow-hidden rounded-xl border border-border bg-card shadow-xs">
        <div className="space-y-2 border-b border-border px-4 py-4">
          <Skeleton className="h-5 w-24" />
          <Skeleton className="h-4 w-56 max-w-full" />
        </div>
        <div className="grid grid-cols-5 gap-3 border-b border-border bg-muted px-3 py-3">
          {Array.from({ length: 5 }, (_, index) => (
            <Skeleton key={index} className="h-4 w-20 max-w-full" />
          ))}
        </div>
        {Array.from({ length: 3 }, (_, row) => (
          <div
            key={row}
            className="grid grid-cols-5 gap-3 border-b border-border px-3 py-4 last:border-0"
          >
            {Array.from({ length: 5 }, (_, column) => (
              <Skeleton key={column} className="h-4 w-28 max-w-full" />
            ))}
          </div>
        ))}
      </section>
    </div>
  );
}
