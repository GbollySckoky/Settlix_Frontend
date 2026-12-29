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
import type { MerchantProvider } from "@/lib/interfaces/merchant-interface";

function formatDate(value?: string) {
  if (!value) return "—";
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? "—"
    : date.toLocaleDateString("en-GB", { dateStyle: "medium" });
}

export default function ProviderTable({
  data,
  isPending,
  error,
  pendingId,
  onRetry,
  onToggle,
}: {
  data?: MerchantProvider[];
  isPending: boolean;
  error: Error | null;
  pendingId?: string;
  onRetry: () => void;
  onToggle: (provider: MerchantProvider) => void;
}) {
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
        <Table aria-label="Registered payment providers" aria-busy={isPending}>
          <TableHeader className="bg-muted">
            <TableRow>
              <TableHead>Provider</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Registered</TableHead>
              <TableHead className="text-right">Action</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isPending ? (
              Array.from({ length: 3 }, (_, row) => (
                <TableRow key={row} aria-hidden="true">
                  {Array.from({ length: 4 }, (_, cell) => (
                    <TableCell key={cell}>
                      <Skeleton className="h-4 w-24 max-w-full" />
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : data?.length ? (
              data.map((item) => {
                const name =
                  item.provider.charAt(0).toUpperCase() +
                  item.provider.slice(1).toLowerCase();
                const pending = pendingId === item.id;
                return (
                  <TableRow key={item.id}>
                    <TableCell className="font-semibold">{name}</TableCell>
                    <TableCell>
                      <span
                        className={`rounded-full px-2.5 py-1 text-xs font-semibold ${item.isActive ? "bg-success-bg text-success" : "bg-muted text-muted-foreground"}`}
                      >
                        {item.isActive ? "Active" : "Inactive"}
                      </span>
                    </TableCell>
                    <TableCell>{formatDate(item.createdAt)}</TableCell>
                    <TableCell className="text-right">
                      <button
                        type="button"
                        disabled={pending}
                        onClick={() => onToggle(item)}
                        className="h-8 cursor-pointer rounded-md border border-border px-3 text-xs font-semibold hover:bg-muted disabled:cursor-wait disabled:opacity-60"
                      >
                        {pending
                          ? "Saving…"
                          : item.isActive
                            ? "Disable"
                            : "Enable"}
                      </button>
                    </TableCell>
                  </TableRow>
                );
              })
            ) : (
              <TableRow>
                <TableCell
                  colSpan={4}
                  className="py-10 text-center text-muted-foreground"
                >
                  No providers registered for this merchant.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      )}
    </section>
  );
}
