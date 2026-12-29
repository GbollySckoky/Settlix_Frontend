"use client";

import { useState, type FormEvent } from "react";
import MerchantTable from "./components/MerchantTable";
import { getApiErrorMessage } from "@/lib/api";
import {
  useCreateMerchant,
  useMerchants,
} from "@/lib/hooks/useMerchantManagement";

export default function MerchantListFeature() {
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

      <MerchantTable
        data={merchants.data}
        isPending={merchants.isPending}
        error={merchants.error}
        onRetry={() => void merchants.refetch()}
      />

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
