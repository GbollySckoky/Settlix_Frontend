import Link from "next/link";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { CustomerRowsSkeleton } from "@/components/ui/CustomerSkeletons";
import { getApiErrorMessage } from "@/lib/api";
import type { CustomersResponse } from "@/lib/interfaces/merchant-interface";

function formatDate(value?: string | null) {
  if (!value) return "—";
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? "—"
    : date.toLocaleDateString("en-GB", { dateStyle: "medium" });
}

export default function CustomerTable({
  data,
  isPending,
  isFetching,
  error,
  onRetry,
  page,
  onPageChange,
}: {
  data?: CustomersResponse;
  isPending: boolean;
  isFetching: boolean;
  error: Error | null;
  onRetry: () => void;
  page: number;
  onPageChange: (page: number) => void;
}) {
  const pagination = data?.pagination;
  return (
    <section className="overflow-hidden rounded-xl border border-border bg-card shadow-xs">
      {error ? (
        <div className="px-4 py-10 text-center">
          <p role="alert" className="text-sm text-destructive">
            {getApiErrorMessage(error)}
          </p>
          <button
            type="button"
            onClick={onRetry}
            className="mt-2 cursor-pointer text-sm font-medium text-primary hover:underline"
          >
            Try again
          </button>
        </div>
      ) : (
        <Table aria-label="Merchant customers" aria-busy={isFetching}>
          <TableHeader className="bg-muted">
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Email</TableHead>
              <TableHead>Phone</TableHead>
              <TableHead>Customer ID</TableHead>
              <TableHead>Created</TableHead>
              <TableHead>Updated</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isPending ? (
              <CustomerRowsSkeleton />
            ) : data?.data.length ? (
              data.data.map((customer) => {
                const name =
                  [customer.firstName, customer.lastName]
                    .filter(Boolean)
                    .join(" ") || "—";
                return (
                  <TableRow key={customer.id} className="cursor-pointer">
                    <TableCell className="font-medium">
                      <Link
                        href={`/customers/${encodeURIComponent(customer.id)}`}
                        className="hover:text-primary hover:underline"
                      >
                        {name}
                      </Link>
                    </TableCell>
                    <TableCell>{customer.email || "—"}</TableCell>
                    <TableCell>{customer.phone || "—"}</TableCell>
                    <TableCell className="font-mono text-xs">
                      {customer.id}
                    </TableCell>
                    <TableCell>{formatDate(customer.createdAt)}</TableCell>
                    <TableCell>{formatDate(customer.updatedAt)}</TableCell>
                  </TableRow>
                );
              })
            ) : (
              <TableRow>
                <TableCell
                  colSpan={6}
                  className="py-10 text-center text-muted-foreground"
                >
                  No customers found.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      )}
      {pagination && !error && (
        <div className="flex items-center justify-between border-t border-border px-4 py-3 text-sm">
          <p className="text-muted-foreground">
            {pagination.total}{" "}
            {pagination.total === 1 ? "customer" : "customers"}
          </p>
          <div className="flex items-center gap-3">
            <span className="text-muted-foreground">
              Page {pagination.page} of {Math.max(pagination.totalPages, 1)}
            </span>
            <button
              type="button"
              disabled={pagination.page <= 1 || isFetching}
              onClick={() => onPageChange(Math.max(1, page - 1))}
              className="h-8 rounded-md border border-border px-2.5 font-medium hover:bg-muted disabled:cursor-not-allowed disabled:opacity-50"
            >
              Previous
            </button>
            <button
              type="button"
              disabled={pagination.page >= pagination.totalPages || isFetching}
              onClick={() => onPageChange(page + 1)}
              className="h-8 rounded-md border border-border px-2.5 font-medium hover:bg-muted disabled:cursor-not-allowed disabled:opacity-50"
            >
              Next
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
