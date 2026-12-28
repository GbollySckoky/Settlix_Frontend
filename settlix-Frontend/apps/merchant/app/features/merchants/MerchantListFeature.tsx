"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { getApiErrorMessage } from "@/lib/api";
import { useCreateMerchant, useMerchants } from "@/lib/hooks/useMerchantManagement";

function createdDate(value?: string) {
  if (!value) return "—";
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "—" : date.toLocaleDateString();
}

export default function MerchantListFeature() {
  const router = useRouter();
  const merchants = useMerchants();
  const createMerchant = useCreateMerchant();
  const [createOpen, setCreateOpen] = useState(false);

  function submitCreate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const values = new FormData(event.currentTarget);
    createMerchant.mutate(
      {
        businessName: String(values.get("businessName")).trim(),
        website: String(values.get("website")).trim(),
        country: String(values.get("country")).trim(),
      },
      { onSuccess: () => setCreateOpen(false) },
    );
  }

  return (
    <div className="page-layout">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="page-title">Merchants</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Create and manage your merchant businesses.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setCreateOpen(true)}
          className="h-10 cursor-pointer rounded-lg bg-primary px-4 text-sm font-semibold text-primary-foreground hover:bg-primary-hover"
        >
          Create merchant
        </button>
      </div>

      <section className="overflow-hidden rounded-xl border border-border bg-card shadow-xs">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Business name</TableHead>
              <TableHead>Merchant ID</TableHead>
              <TableHead>Country</TableHead>
              <TableHead>Website</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Created</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {merchants.isPending && (
              <TableRow>
                <TableCell colSpan={6} className="py-8 text-center text-muted-foreground">
                  Loading merchants…
                </TableCell>
              </TableRow>
            )}
            {merchants.error && (
              <TableRow>
                <TableCell colSpan={6} className="py-8 text-center">
                  <p role="alert" className="text-destructive">
                    {getApiErrorMessage(merchants.error)}
                  </p>
                  <button
                    type="button"
                    onClick={() => void merchants.refetch()}
                    className="mt-2 cursor-pointer font-medium text-primary hover:underline"
                  >
                    Try again
                  </button>
                </TableCell>
              </TableRow>
            )}
            {!merchants.isPending &&
              !merchants.error &&
              merchants.data?.data.length === 0 && (
                <TableRow>
                  <TableCell colSpan={6} className="py-10 text-center text-muted-foreground">
                    No merchants yet. Create one to get started.
                  </TableCell>
                </TableRow>
              )}
            {merchants.data?.data.map((merchant) => {
              const href = `/merchants/${encodeURIComponent(merchant.id)}`;
              return (
              <TableRow
                key={merchant.id}
                role="link"
                tabIndex={0}
                aria-label={`Open ${merchant.businessName}`}
                className="cursor-pointer focus-visible:outline-2 focus-visible:outline-primary"
                onClick={(event) => {
                  if ((event.target as Element).closest("a, button, input, select")) return;
                  router.push(href);
                }}
                onKeyDown={(event) => {
                  if (event.target !== event.currentTarget) return;
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    router.push(href);
                  }
                }}
              >
                <TableCell>
                  <Link
                    href={href}
                    className="font-semibold text-primary hover:underline"
                  >
                    {merchant.businessName}
                  </Link>
                </TableCell>
                <TableCell className="font-mono text-xs">{merchant.id}</TableCell>
                <TableCell>{merchant.country}</TableCell>
                <TableCell>
                  {merchant.website ? (
                    <a
                      href={merchant.website}
                      target="_blank"
                      rel="noreferrer"
                      className="text-primary hover:underline"
                    >
                      {merchant.website}
                    </a>
                  ) : (
                    "—"
                  )}
                </TableCell>
                <TableCell>{merchant.status ?? "—"}</TableCell>
                <TableCell>{createdDate(merchant.createdAt)}</TableCell>
              </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </section>

      {createOpen && (
        <div
          className="fixed inset-0 z-50 grid place-items-center bg-overlay/50 p-4"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setCreateOpen(false);
          }}
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="create-merchant-title"
            className="w-full max-w-lg rounded-2xl border border-border bg-card p-6 shadow-xl"
          >
            <h2 id="create-merchant-title" className="text-xl font-semibold">
              Create merchant
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Add the business details for your merchant account.
            </p>
            <form onSubmit={submitCreate} className="mt-6 grid gap-4">
              <label className="grid gap-1.5 text-sm font-medium">
                Business name
                <input
                  required
                  name="businessName"
                  autoComplete="organization"
                  placeholder="Lagos Market"
                  className="h-11 rounded-lg border border-input bg-card px-3 outline-none focus:border-primary focus:ring-3 focus:ring-ring/10"
                />
              </label>
              <label className="grid gap-1.5 text-sm font-medium">
                Website
                <input
                  required
                  type="url"
                  name="website"
                  autoComplete="url"
                  placeholder="https://example.com"
                  className="h-11 rounded-lg border border-input bg-card px-3 outline-none focus:border-primary focus:ring-3 focus:ring-ring/10"
                />
              </label>
              <label className="grid gap-1.5 text-sm font-medium">
                Country
                <input
                  required
                  name="country"
                  autoComplete="country-name"
                  placeholder="Nigeria"
                  className="h-11 rounded-lg border border-input bg-card px-3 outline-none focus:border-primary focus:ring-3 focus:ring-ring/10"
                />
              </label>
              {createMerchant.error && (
                <p role="alert" className="text-sm text-destructive">
                  {getApiErrorMessage(createMerchant.error)}
                </p>
              )}
              <div className="mt-2 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setCreateOpen(false)}
                  className="h-10 cursor-pointer rounded-lg border border-border px-4 text-sm font-medium hover:bg-muted"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={createMerchant.isPending}
                  className="h-10 cursor-pointer rounded-lg bg-primary px-4 text-sm font-semibold text-primary-foreground hover:bg-primary-hover disabled:cursor-wait disabled:opacity-60"
                >
                  {createMerchant.isPending ? "Creating…" : "Create merchant"}
                </button>
              </div>
            </form>
          </section>
        </div>
      )}
    </div>
  );
}
