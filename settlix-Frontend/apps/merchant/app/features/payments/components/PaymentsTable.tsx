import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Skeleton } from "@/components/ui/skeleton";
import { getApiErrorMessage } from "@/lib/api";
import type { MerchantPayment } from "@/lib/interfaces/merchant-interface";
import PaymentsPagination from "./PaymentsPagination";
import PaymentRow from "./PaymentRow";

type PaymentsTableProps = {
  data?: MerchantPayment[];
  page: number;
  totalPages: number;
  total: number;
  isPending: boolean;
  isFetching: boolean;
  error: Error | null;
  onRetry: () => void;
  onPageChange: (page: number) => void;
};

const columns = [
  "Reference",
  "Amount",
  "Status",
  "Gateway",
  "Method",
  "Created",
  "Customer ID",
  "Payment ID",
];

export default function PaymentsTable({
  data,
  page,
  totalPages,
  total,
  isPending,
  isFetching,
  error,
  onRetry,
  onPageChange,
}: PaymentsTableProps) {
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
        <>
          <div className="overflow-x-auto">
            <Table aria-label="Merchant payments" aria-busy={isPending}>
              <TableHeader className="bg-muted">
                <TableRow>
                  {columns.map((column) => (
                    <TableHead key={column}>{column}</TableHead>
                  ))}
                </TableRow>
              </TableHeader>
              <TableBody>
                {isPending ? (
                  Array.from({ length: 5 }, (_, row) => (
                    <TableRow key={row} aria-hidden="true">
                      {columns.map((column) => (
                        <TableCell key={column}>
                          <Skeleton className="h-4 w-24 max-w-full" />
                        </TableCell>
                      ))}
                    </TableRow>
                  ))
                ) : data?.length ? (
                  data.map((payment) => (
                    <PaymentRow key={payment.id} payment={payment} />
                  ))
                ) : (
                  <TableRow>
                    <TableCell
                      colSpan={columns.length}
                      className="h-64 text-center text-muted-foreground"
                    >
                      No payments found.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>
          <PaymentsPagination
            page={page}
            totalPages={totalPages}
            total={total}
            disabled={isFetching}
            onPageChange={onPageChange}
          />
        </>
      )}
    </section>
  );
}
