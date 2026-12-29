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
import type { MerchantRoutingProvider } from "@/lib/interfaces/merchant-interface";

function displayName(value: string) {
  return value.charAt(0).toUpperCase() + value.slice(1).toLowerCase();
}

export default function MerchantRoutingTable({
  data,
  isPending,
  error,
  updatingProviderId,
  canUpdate,
  onRetry,
  onUpdate,
}: {
  data?: MerchantRoutingProvider[];
  isPending: boolean;
  error: Error | null;
  updatingProviderId?: string;
  canUpdate: boolean;
  onRetry: () => void;
  onUpdate: (providerId: string, priority: number) => void;
}) {
  const [providerQuery, setProviderQuery] = useState("");
  const [activeQuery, setActiveQuery] = useState("all");
  const [verifiedQuery, setVerifiedQuery] = useState("all");
  const [appliedProviderQuery, setAppliedProviderQuery] = useState("");
  const [appliedActiveQuery, setAppliedActiveQuery] = useState("all");
  const [appliedVerifiedQuery, setAppliedVerifiedQuery] = useState("all");
  const [page, setPage] = useState(1);
  const pageSize = 10;
  const filteredData = useMemo(
    () =>
      (data ?? []).filter((provider) => {
        const matchesProvider = provider.provider
          .toLowerCase()
          .includes(appliedProviderQuery.toLowerCase());
        const matchesActive =
          appliedActiveQuery === "all" ||
          (appliedActiveQuery === "active"
            ? provider.isActive
            : !provider.isActive);
        const matchesVerified =
          appliedVerifiedQuery === "all" ||
          (appliedVerifiedQuery === "verified"
            ? provider.isVerified
            : !provider.isVerified);
        return matchesProvider && matchesActive && matchesVerified;
      }),
    [data, appliedProviderQuery, appliedActiveQuery, appliedVerifiedQuery],
  );
  const totalPages = Math.max(1, Math.ceil(filteredData.length / pageSize));
  const visibleData = filteredData.slice(
    (page - 1) * pageSize,
    page * pageSize,
  );

  function applyFilters(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setAppliedProviderQuery(providerQuery.trim());
    setAppliedActiveQuery(activeQuery);
    setAppliedVerifiedQuery(verifiedQuery);
    setPage(1);
  }

  function resetFilters() {
    setProviderQuery("");
    setActiveQuery("all");
    setVerifiedQuery("all");
    setAppliedProviderQuery("");
    setAppliedActiveQuery("all");
    setAppliedVerifiedQuery("all");
    setPage(1);
  }

  function submit(
    event: FormEvent<HTMLFormElement>,
    provider: MerchantRoutingProvider,
  ) {
    event.preventDefault();
    const priority = Number(new FormData(event.currentTarget).get("priority"));
    if (priority !== provider.priority && updatingProviderId !== provider.id) {
      onUpdate(provider.id, priority);
    }
  }

  return (
    <div>
      <div className="border-b border-border px-4 py-3 text-sm text-muted-foreground sm:px-5">
        Checkout tries active providers with lower priority numbers first.
        Changes apply to this merchant only.
      </div>
      <form
        onSubmit={applyFilters}
        className="grid gap-3 border-b border-border p-4 sm:grid-cols-[minmax(160px,1fr)_150px_150px_auto_auto] sm:items-end sm:px-5"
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
          Active
          <select
            value={activeQuery}
            onChange={(event) => setActiveQuery(event.target.value)}
            className="h-10 rounded-lg border border-input bg-background px-3 text-foreground outline-none focus:border-primary focus:ring-3 focus:ring-ring/10"
          >
            <option value="all">All</option>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
          </select>
        </label>
        <label className="grid gap-1.5 text-sm font-medium text-muted-foreground">
          Verified
          <select
            value={verifiedQuery}
            onChange={(event) => setVerifiedQuery(event.target.value)}
            className="h-10 rounded-lg border border-input bg-background px-3 text-foreground outline-none focus:border-primary focus:ring-3 focus:ring-ring/10"
          >
            <option value="all">All</option>
            <option value="verified">Verified</option>
            <option value="unverified">Unverified</option>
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
        <div className="px-4 py-8 text-center">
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
        <Table aria-label="Merchant provider routing" aria-busy={isPending}>
          <TableHeader className="bg-muted">
            <TableRow>
              <TableHead>Provider</TableHead>
              <TableHead>Active</TableHead>
              <TableHead>Verified</TableHead>
              <TableHead>Priority</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isPending ? (
              Array.from({ length: 3 }, (_, row) => (
                <TableRow key={row} aria-hidden="true">
                  {Array.from({ length: 4 }, (_, cell) => (
                    <TableCell key={cell}>
                      <Skeleton className="h-4 w-24" />
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : visibleData.length ? (
              visibleData.map((provider) => (
                <TableRow key={provider.id}>
                  <TableCell className="font-semibold">
                    {displayName(provider.provider)}
                  </TableCell>
                  <TableCell>{provider.isActive ? "Yes" : "No"}</TableCell>
                  <TableCell>{provider.isVerified ? "Yes" : "No"}</TableCell>
                  <TableCell>
                    {canUpdate ? (
                      <form
                        key={`${provider.id}-${provider.priority}`}
                        onSubmit={(event) => submit(event, provider)}
                        className="flex items-center gap-2"
                      >
                        <input
                          aria-label={`${provider.provider} routing priority`}
                          name="priority"
                          type="number"
                          min={1}
                          max={1000}
                          step={1}
                          required
                          defaultValue={provider.priority}
                          disabled={
                            !provider.isActive ||
                            updatingProviderId === provider.id
                          }
                          className="h-9 w-24 rounded-lg border border-input bg-background px-3 text-sm disabled:opacity-60"
                        />
                        <button
                          type="submit"
                          disabled={
                            !provider.isActive ||
                            updatingProviderId === provider.id
                          }
                          className="h-9 cursor-pointer rounded-lg bg-primary px-3 text-xs font-semibold text-primary-foreground hover:bg-primary-hover disabled:cursor-wait disabled:opacity-60"
                        >
                          {updatingProviderId === provider.id
                            ? "Saving…"
                            : "Save"}
                        </button>
                      </form>
                    ) : (
                      <span>{provider.priority}</span>
                    )}
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={4}
                  className="h-64 text-center text-muted-foreground"
                >
                  {data?.length
                    ? "No matching routing providers."
                    : "Register a provider to set its routing priority."}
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
