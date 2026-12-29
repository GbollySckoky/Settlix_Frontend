"use client";

import { useState, type FormEvent } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import { getApiErrorMessage } from "@/lib/api";
import { useActiveMerchant } from "@/lib/hooks/useActiveMerchant";
import { useMerchant, useUpdateMerchant } from "@/lib/hooks/useMerchantManagement";

export default function SettingsPage() {
  const { merchantId } = useActiveMerchant();
  const merchant = useMerchant(merchantId);
  const updateMerchant = useUpdateMerchant(merchantId);
  const [saved, setSaved] = useState(false);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const values = new FormData(event.currentTarget);
    setSaved(false);
    updateMerchant.mutate(
      {
        businessName: String(values.get("businessName")).trim(),
        website: String(values.get("website")).trim(),
        country: String(values.get("country")).trim(),
      },
      { onSuccess: () => setSaved(true) },
    );
  }

  return (
    <div className="page-layout">
      <div>
        <h1 className="page-title">Settings</h1>
        <p className="mt-1 text-sm text-muted-foreground">Manage the selected merchant’s business profile.</p>
      </div>

      {!merchantId ? (
        <section className="rounded-xl border border-border bg-card px-4 py-10 text-center text-sm text-muted-foreground shadow-xs">
          Select a merchant from the sidebar to manage its settings.
        </section>
      ) : merchant.isPending ? (
        <section className="space-y-5 rounded-xl border border-border bg-card p-5 shadow-xs" aria-busy="true" aria-label="Loading merchant settings">
          <Skeleton className="h-5 w-44" />
          {Array.from({ length: 3 }, (_, index) => (
            <div key={index} className="space-y-2">
              <Skeleton className="h-4 w-24" />
              <Skeleton className="h-10 w-full" />
            </div>
          ))}
          <Skeleton className="h-10 w-28" />
        </section>
      ) : merchant.error || !merchant.data ? (
        <section className="rounded-xl border border-border bg-card p-5 shadow-xs">
          <p role="alert" className="text-sm text-destructive">
            {merchant.error ? getApiErrorMessage(merchant.error) : "Merchant not found."}
          </p>
          <button type="button" onClick={() => void merchant.refetch()} className="mt-2 cursor-pointer text-sm font-medium text-primary hover:underline">Try again</button>
        </section>
      ) : (
        <section className="max-w-3xl rounded-xl border border-border bg-card p-5 shadow-xs sm:p-6">
          <h2 className="font-semibold">Business profile</h2>
          <p className="mt-1 text-sm text-muted-foreground">These details are shown for this merchant.</p>
          <form onSubmit={submit} className="mt-6 grid gap-4">
            <label className="grid gap-1.5 text-sm font-medium">
              Business name
              <input required name="businessName" defaultValue={merchant.data.businessName} autoComplete="organization" className="h-11 rounded-lg border border-input bg-background px-3 outline-none focus:border-primary focus:ring-3 focus:ring-ring/10" />
            </label>
            <label className="grid gap-1.5 text-sm font-medium">
              Website
              <input required type="url" name="website" defaultValue={merchant.data.website} autoComplete="url" className="h-11 rounded-lg border border-input bg-background px-3 outline-none focus:border-primary focus:ring-3 focus:ring-ring/10" />
            </label>
            <label className="grid gap-1.5 text-sm font-medium">
              Country
              <input required name="country" defaultValue={merchant.data.country} autoComplete="country-name" className="h-11 rounded-lg border border-input bg-background px-3 outline-none focus:border-primary focus:ring-3 focus:ring-ring/10" />
            </label>
            {updateMerchant.error && <p role="alert" className="text-sm text-destructive">{getApiErrorMessage(updateMerchant.error)}</p>}
            {saved && <p role="status" className="text-sm text-success">Profile saved.</p>}
            <div>
              <button type="submit" disabled={updateMerchant.isPending} className="h-10 cursor-pointer rounded-lg bg-primary px-4 text-sm font-semibold text-primary-foreground hover:bg-primary-hover disabled:cursor-wait disabled:opacity-60">
                {updateMerchant.isPending ? "Saving…" : "Save changes"}
              </button>
            </div>
          </form>
        </section>
      )}
    </div>
  );
}
