import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import type {
  RecordDetailsProps,
  RecordTableProps,
} from "@/lib/interface/pagination-interface";
import { getApiErrorMessage } from "@/lib/api";

export const recordLayout = "page-layout";
export function recordHref(route: string, id: string, query: string) {
  return route + "/" + encodeURIComponent(id) + (query ? "?" + query : "");
}
export function recordLink(route: string, id: string | null, label = id) {
  return id ? (
    <Link
      key={route + id}
      href={recordHref(route, id, "")}
      className="font-medium text-primary hover:underline"
    >
      {label || id}
    </Link>
  ) : null;
}
export function dateTime(value: string | null) {
  return value
    ? new Date(value).toLocaleString("en-GB", {
        dateStyle: "medium",
        timeStyle: "short",
      })
    : "—";
}
function RequestError({
  error,
  retry,
}: Pick<RecordTableProps, "error" | "retry">) {
  return (
    <div
      role="alert"
      data-request-error=""
      className="flex flex-col items-center gap-2 text-center px-5 text-sm text-destructive"
    >
      {getApiErrorMessage(error)}
      <button
        className="cursor-pointer font-semibold text-primary"
        onClick={retry}
      >
        Retry
      </button>
    </div>
  );
}
export function RecordTable({
  columns,
  rows,
  loading,
  error,
  retry,
}: RecordTableProps) {
  if (error) return <RequestError error={error} retry={retry} />;
  return (
    <Table aria-busy={loading}>
      <TableHeader className="bg-muted">
        <TableRow>
          {columns.map((label) => (
            <TableHead className="px-5 text-muted-foreground" key={label}>
              {label}
            </TableHead>
          ))}
        </TableRow>
      </TableHeader>
      <TableBody>
        {loading ? (
          Array.from({ length: 6 }, (_, i) => (
            <TableRow key={i}>
              {columns.map((label) => (
                <TableCell key={label} className="px-5 py-4">
                  <Skeleton className="h-5 w-24" />
                </TableCell>
              ))}
            </TableRow>
          ))
        ) : rows.length ? (
          rows.map((row) => (
            <TableRow key={row.id} className="border-border">
              {row.cells.map((cell, i) => (
                <TableCell className="px-5 py-4" key={columns[i]}>
                  {cell}
                </TableCell>
              ))}
            </TableRow>
          ))
        ) : (
          <TableRow>
            <TableCell
              colSpan={columns.length}
              className="h-32 text-center text-muted-foreground"
            >
              No matching records.
            </TableCell>
          </TableRow>
        )}
      </TableBody>
    </Table>
  );
}
export function RecordDetails({
  title,
  route,
  loading,
  error,
  retry,
  fields,
  children,
  backLabel,
}: RecordDetailsProps) {
  const query = useSearchParams().toString();
  return (
    <div className={recordLayout}>
      <Link
        href={route + (query ? "?" + query : "")}
        className="inline-flex items-center gap-2 text-sm font-medium text-primary"
      >
        <ArrowLeft size={16} />
        Back to {backLabel ?? title.toLowerCase() + "s"}
      </Link>
      <h1 className="page-title">{title} details</h1>
      <Card className="max-w-4xl border-border shadow-xs">
        {error ? (
          <RequestError error={error} retry={retry} />
        ) : (
          <CardContent aria-busy={loading}>
            <dl className="grid gap-6 sm:grid-cols-2">
              {loading
                ? Array.from({ length: 8 }, (_, i) => (
                    <div key={i}>
                      <Skeleton className="mb-2 h-3 w-20" />
                      <Skeleton className="h-5 w-3/4" />
                    </div>
                  ))
                : Object.entries(fields).map(([label, value]) => (
                    <div key={label}>
                      <dt className="text-caption text-muted-foreground">
                        {label}
                      </dt>
                      <dd className="mt-2 text-sm font-medium wrap-anywhere">
                        {value || "—"}
                      </dd>
                    </div>
                  ))}
            </dl>
          </CardContent>
        )}
      </Card>
      {!loading && !error && children}
    </div>
  );
}
