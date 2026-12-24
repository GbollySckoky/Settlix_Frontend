import { Skeleton } from "@/components/ui/skeleton";
import { TableCell, TableRow } from "@/components/ui/table";

export function CustomerRowsSkeleton() {
  return Array.from({ length: 6 }, (_, i) => (
    <TableRow aria-hidden="true" key={i}>
      <TableCell className="flex items-center gap-3 px-5 py-4">
        <Skeleton className="size-9 rounded-full" />
        <Skeleton className="h-4 w-28" />
      </TableCell>
      {["w-40", "w-32", "w-24", "w-6"].map((width) => (
        <TableCell key={width} className="px-5">
          <Skeleton className={"h-4 " + width} />
        </TableCell>
      ))}
    </TableRow>
  ));
}

export function CustomerDetailsSkeleton() {
  return (
    <div
      className="space-y-7 px-6"
      aria-busy="true"
      aria-label="Loading user details"
    >
      <div className="flex items-center gap-4">
        <Skeleton className="size-14 rounded-full" />
        <Skeleton className="h-6 w-44" />
      </div>
      <div className="grid gap-6 sm:grid-cols-2">
        {Array.from({ length: 5 }, (_, i) => (
          <div key={i} className="space-y-2">
            <Skeleton className="h-3 w-20" />
            <Skeleton className="h-5 w-3/4" />
          </div>
        ))}
      </div>
    </div>
  );
}
