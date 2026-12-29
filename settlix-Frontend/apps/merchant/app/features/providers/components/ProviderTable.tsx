"use client";

import { useMemo, useState, type FormEvent } from "react";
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
  verifyingId,
  canVerify,
  canManage,
  onRetry,
  onToggle,
  onVerify,
}: {
  data?: MerchantProvider[];
  isPending: boolean;
  error: Error | null;
  pendingId?: string;
  verifyingId?: string;
  canVerify: boolean;
  canManage: boolean;
  onRetry: () => void;
  onToggle: (provider: MerchantProvider) => void;
  onVerify: (provider: MerchantProvider) => void;
}) {
  const [providerQuery, setProviderQuery] = useState("");
  const [statusQuery, setStatusQuery] = useState("all");
  const [appliedProviderQuery, setAppliedProviderQuery] = useState("");
  const [appliedStatusQuery, setAppliedStatusQuery] = useState("all");
  const [page, setPage] = useState(1);
  const pageSize = 10;
  const filteredData = useMemo(
    () =>
      (data ?? []).filter((item) => {
        const name = item.provider.toLowerCase();
        const matchesName = name.includes(appliedProviderQuery.toLowerCase());
        const matchesStatus =
          appliedStatusQuery === "all" ||
          (appliedStatusQuery === "active" ? item.isActive : !item.isActive);
        return matchesName && matchesStatus;
      }),
    [data, appliedProviderQuery, appliedStatusQuery],
  );
  const totalPages = Math.max(1, Math.ceil(filteredData.length / pageSize));
  const visibleData = filteredData.slice(
    (page - 1) * pageSize,
    page * pageSize,
  );

  function applyFilters(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setAppliedProviderQuery(providerQuery.trim());
    setAppliedStatusQuery(statusQuery);
    setPage(1);
  }

  function resetFilters() {
    setProviderQuery("");
    setStatusQuery("all");
    setAppliedProviderQuery("");
    setAppliedStatusQuery("all");
    setPage(1);
  }

  return (
    <div>
      <form
        onSubmit={applyFilters}
        className="grid gap-3 border-b border-border p-4 sm:grid-cols-[minmax(180px,1fr)_180px_auto_auto] sm:items-end sm:px-5"
      >
        <label className="grid gap-1.5 text-sm font-medium text-muted-foreground">
          Provider
          <input
            value={providerQuery}
            onChange={(event) => setProviderQuery(event.target.value)}
            placeholder="All providers"
            className="h-10 rounded-lg border border-input bg-background px-3 text-foreground outline-none focus:border-primary focus:ring-3 focus:ring-ring/10"
          />
        </label>
        <label className="grid gap-1.5 text-sm font-medium text-muted-foreground">
          Status
          <select
            value={statusQuery}
            onChange={(event) => setStatusQuery(event.target.value)}
            className="h-10 rounded-lg border border-input bg-background px-3 text-foreground outline-none focus:border-primary focus:ring-3 focus:ring-ring/10"
          >
            <option value="all">All statuses</option>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
          </select>
        </label>
        <button
          type="submit"
          className="h-10 cursor-pointer rounded-lg bg-primary px-4 text-sm font-semibold text-primary-foreground hover:bg-primary-hover"
        >
          Apply filters
        </button>
        <button
          type="button"
          onClick={resetFilters}
          className="h-10 cursor-pointer px-2 text-sm font-semibold text-primary hover:underline"
        >
          Reset
        </button>
      </form>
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
              <TableHead>Verification</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Registered</TableHead>
              {canManage && <TableHead className="text-right">Action</TableHead>}
            </TableRow>
          </TableHeader>
          <TableBody>
            {isPending ? (
              Array.from({ length: 3 }, (_, row) => (
                <TableRow key={row} aria-hidden="true">
                  {Array.from({ length: 5 }, (_, cell) => (
                    <TableCell key={cell}>
                      <Skeleton className="h-4 w-24 max-w-full" />
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : visibleData.length ? (
              visibleData.map((item) => {
                const name =
                  item.provider.charAt(0).toUpperCase() +
                  item.provider.slice(1).toLowerCase();
                const pending = pendingId === item.id;
                return (
                  <TableRow key={item.id}>
                    <TableCell className="font-semibold">{name}</TableCell>
                    <TableCell>
                      {item.isVerified ? (
                        <span className="rounded-full bg-success-bg px-2.5 py-1 text-xs font-semibold text-success">
                          Verified
                        </span>
                      ) : canVerify ? (
                        <button
                          type="button"
                          disabled={verifyingId === item.id}
                          onClick={() => onVerify(item)}
                          className="h-8 cursor-pointer rounded-md border border-border px-3 text-xs font-semibold hover:bg-muted disabled:cursor-wait disabled:opacity-60"
                        >
                          {verifyingId === item.id
                            ? "Verifying…"
                            : "Verify account"}
                        </button>
                      ) : (
                        <span className="text-xs text-muted-foreground">
                          Owner verification required
                        </span>
                      )}
                    </TableCell>
                    <TableCell>
                      <span
                        className={`rounded-full px-2.5 py-1 text-xs font-semibold ${item.isActive ? "bg-success-bg text-success" : "bg-muted text-muted-foreground"}`}
                      >
                        {item.isActive ? "Active" : "Inactive"}
                      </span>
                    </TableCell>
                    <TableCell>{formatDate(item.createdAt)}</TableCell>
                    {canManage && <TableCell className="text-right">
                      <button
                        type="button"
                        disabled={
                          pending || (!item.isActive && !item.isVerified)
                        }
                        onClick={() => onToggle(item)}
                        title={
                          !item.isActive && !item.isVerified
                            ? "Verify provider credentials before activating."
                            : undefined
                        }
                        className="h-8 cursor-pointer rounded-md border border-border px-3 text-xs font-semibold hover:bg-muted disabled:cursor-wait disabled:opacity-60"
                      >
                        {pending
                          ? "Saving…"
                          : !item.isActive && !item.isVerified
                            ? "Verify first"
                            : item.isActive
                              ? "Disable"
                              : "Enable"}
                      </button>
                    </TableCell>}
                  </TableRow>
                );
              })
            ) : (
              <TableRow>
                <TableCell
                  colSpan={5}
                  className="h-64 text-center text-muted-foreground"
                >
                  {data?.length
                    ? "No matching providers."
                    : "No providers registered for this merchant."}
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      )}
      <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-border px-4 py-4 text-sm text-muted-foreground sm:px-5">
        <p>
          {filteredData.length}{" "}
          {filteredData.length === 1 ? "provider" : "providers"}
        </p>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setPage((current) => Math.max(1, current - 1))}
            disabled={page <= 1 || isPending || Boolean(error)}
            className="h-10 rounded-lg border border-border px-4 font-medium hover:bg-muted disabled:cursor-not-allowed disabled:opacity-50"
          >
            Previous
          </button>
          <button
            type="button"
            onClick={() =>
              setPage((current) => Math.min(totalPages, current + 1))
            }
            disabled={page >= totalPages || isPending || Boolean(error)}
            className="h-10 rounded-lg border border-border px-4 font-medium hover:bg-muted disabled:cursor-not-allowed disabled:opacity-50"
          >
            Next
          </button>
        </div>
      </footer>
    </div>
  );
}
