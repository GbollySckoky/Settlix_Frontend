import type { PeriodProps } from "@/lib/interface/overview-interface";
import { TableRow, TableCell } from "@/components/ui/table";
import { Skeleton } from "@/components/ui/skeleton";
import { columns } from "@/app/features/overview/metrics";

export function VolumeSkeleton({ days }: PeriodProps) {
  return (
    <div className="mt-8 mr-2 mb-10 flex min-h-44 flex-1 gap-3">
      <div className="flex flex-col justify-between">
        {Array.from({ length: 5 }, (_, i) => (
          <Skeleton key={i} className="h-3 w-8" />
        ))}
      </div>
      <div className="relative flex flex-1 items-end justify-around border-b border-(--border)">
        {Array.from({ length: days }, (_, i) => (
          <Skeleton
            key={i}
            className="max-w-12 rounded-b-none"
            style={{
              width: 75 / days + "%",
              height: [56, 72, 64, 85, 70, 78][i % 6] + "%",
            }}
          />
        ))}
        <div className="absolute inset-x-0 top-full mt-2 flex justify-between">
          {Array.from({ length: 6 }, (_, i) => (
            <Skeleton key={i} className="h-3 w-[10%]" />
          ))}
        </div>
      </div>
    </div>
  );
}

export function ProviderSkeleton() {
  return Array.from({ length: 3 }, (_, i) => (
    <div key={i} className="mt-6">
      <div className="flex items-center justify-between">
        <Skeleton className="h-4 w-24" />
        <Skeleton className="h-6 w-16" />
      </div>
      <Skeleton className="mt-2.5 h-[7px]" />
      <div className="mt-2 flex justify-between">
        <Skeleton className="h-4 w-20" />
        <Skeleton className="h-4 w-16" />
      </div>
    </div>
  ));
}

export function MerchantSkeleton() {
  return Array.from({ length: 5 }, (_, i) => (
    <TableRow key={i} aria-hidden="true" className="border-t border-(--border)">
      {columns.map((column, index) => (
        <TableCell key={column} className="px-3 py-3.5">
          <div className="flex items-center gap-3">
            {index === 0 && (
              <Skeleton className="size-8 shrink-0 rounded-full" />
            )}
            <Skeleton className="h-3.5 w-3/4 min-w-12" />
          </div>
        </TableCell>
      ))}
    </TableRow>
  ));
}
