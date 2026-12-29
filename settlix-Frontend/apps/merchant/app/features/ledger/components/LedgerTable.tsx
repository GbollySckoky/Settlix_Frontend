import type { ReactNode } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Skeleton } from "@/components/ui/skeleton";
import type { LedgerView } from "@/lib/interfaces/merchant-interface";

type LedgerRow = { id: string; cells: ReactNode[] };

export default function LedgerTable({
  view,
  columns,
  rows,
  isPending,
  isFetching,
  page,
  total,
  totalPages,
  onPageChange,
}: {
  view: LedgerView;
  columns: string[];
  rows: LedgerRow[];
  isPending: boolean;
  isFetching: boolean;
  page: number;
  total: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}) {
  return (
    <>
      <Table aria-label={`Ledger ${view}`} aria-busy={isFetching}>
        <TableHeader className="bg-muted">
          <TableRow>
            {columns.map((column) => (
              <TableHead key={column}>{column}</TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {isPending ? (
            Array.from({ length: 6 }, (_, row) => (
              <TableRow aria-hidden="true" key={row}>
                {columns.map((column) => (
                  <TableCell key={column}>
                    <Skeleton className="h-4 w-28" />
                  </TableCell>
                ))}
              </TableRow>
            ))
          ) : rows.length ? (
            rows.map((row) => (
              <TableRow key={row.id}>
                {row.cells.map((cell, index) => (
                  <TableCell key={`${row.id}-${index}`}>{cell}</TableCell>
                ))}
              </TableRow>
            ))
          ) : (
            <TableRow>
              <TableCell
                colSpan={columns.length}
                className="py-10 text-center text-muted-foreground"
              >
                No ledger {view} found.
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
      <div className="flex items-center justify-between border-t border-border px-4 py-3 text-sm">
        <span className="text-muted-foreground">
          {total} {view}
        </span>
        <div className="flex items-center gap-3">
          <span className="text-muted-foreground">
            Page {page} of {Math.max(totalPages, 1)}
          </span>
          <button
            type="button"
            disabled={page <= 1 || isFetching}
            onClick={() => onPageChange(Math.max(1, page - 1))}
            className="h-8 rounded-md border border-border px-2.5 font-medium hover:bg-muted disabled:cursor-not-allowed disabled:opacity-50"
          >
            Previous
          </button>
          <button
            type="button"
            disabled={page >= totalPages || isFetching}
            onClick={() => onPageChange(page + 1)}
            className="h-8 rounded-md border border-border px-2.5 font-medium hover:bg-muted disabled:cursor-not-allowed disabled:opacity-50"
          >
            Next
          </button>
        </div>
      </div>
    </>
  );
}
