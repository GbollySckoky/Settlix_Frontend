import { Skeleton } from "@/components/ui/skeleton";
import { TableCell, TableRow } from "@/components/ui/table";

export function AuditRowsSkeleton() {
  return Array.from({ length: 6 }, (_, i) => (
    <TableRow key={i} aria-hidden="true">
      {["w-40", "w-36", "w-24", "w-32", "w-28", "w-5"].map((width) => (
        <TableCell className="px-5 py-5" key={width}>
          <Skeleton className={"h-4 " + width} />
        </TableCell>
      ))}
    </TableRow>
  ));
}

export function AuditDetailsSkeleton() {
  return (
    <div
      aria-busy="true"
      aria-label="Loading audit entry"
      className="space-y-6 rounded-xl border border-border bg-card p-6"
    >
      <Skeleton className="h-7 w-48" />
      <div className="grid gap-6 sm:grid-cols-2">
        {Array.from({ length: 6 }, (_, i) => (
          <div key={i} className="space-y-2">
            <Skeleton className="h-3 w-24" />
            <Skeleton className="h-4 w-3/4" />
          </div>
        ))}
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <Skeleton className="h-32" />
        <Skeleton className="h-32" />
      </div>
    </div>
  );
}
