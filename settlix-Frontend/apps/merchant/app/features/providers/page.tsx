"use client";

import { useState, type FormEvent } from "react";
import ProviderTable from "./components/ProviderTable";
import { ProviderPageSkeleton } from "@/components/ui/ProviderSkeletons";
import { getApiErrorMessage } from "@/lib/api";
import { useActiveMerchant } from "@/lib/hooks/useActiveMerchant";
import {
  useProviders,
  useRegisterProvider,
  useUpdateProviderStatus,
} from "@/lib/hooks/useProviders";

const providerOptions = ["paystack", "flutterwave", "monnify"];

function displayName(value: string) {
  return value.charAt(0).toUpperCase() + value.slice(1).toLowerCase();
}

export default function ProvidersPage() {
  const { merchantId } = useActiveMerchant();
  const providers = useProviders();
  const registerProvider = useRegisterProvider();
  const updateProviderStatus = useUpdateProviderStatus();
  const [provider, setProvider] = useState("");

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = {
      provider: provider,
    };
    registerProvider.mutate(data);
  }

  if (providers.isPending && merchantId) return <ProviderPageSkeleton />;

  return (
    <div className="page-layout">
      <div>
        <h1 className="page-title">Providers</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Register and manage payment gateways for the selected merchant.
        </p>
      </div>

      {!merchantId ? (
        <section className="rounded-xl border border-border bg-card px-4 py-10 text-center text-sm text-muted-foreground shadow-xs">
          Select a merchant from the sidebar to manage its providers.
        </section>
      ) : (
        <>
          <section className="rounded-xl border border-border bg-card p-4 shadow-xs">
            <h2 className="font-semibold">Register a payment provider</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              New providers are registered as inactive.
            </p>
            <form onSubmit={submit} className="mt-4 flex flex-wrap gap-3">
              <select
                aria-label="Payment provider"
                value={provider}
                onChange={(event) => setProvider(event.target.value)}
                className="h-10 min-w-52 rounded-lg border border-input bg-background px-3 text-sm outline-none focus:border-primary focus:ring-3 focus:ring-ring/10"
              >
                {providerOptions.map((item) => (
                  <option key={item} value={item}>
                    {displayName(item)}
                  </option>
                ))}
              </select>
              <button
                type="submit"
                disabled={registerProvider.isPending}
                className="h-10 cursor-pointer rounded-lg bg-primary px-4 text-sm font-semibold text-primary-foreground hover:bg-primary-hover disabled:cursor-wait disabled:opacity-60"
              >
                {registerProvider.isPending
                  ? "Registering…"
                  : "Register provider"}
              </button>
            </form>
            {registerProvider.error && (
              <p role="alert" className="mt-3 text-sm text-destructive">
                {getApiErrorMessage(registerProvider.error)}
              </p>
            )}
          </section>

          <ProviderTable
            data={providers.data}
            isPending={providers.isPending}
            error={providers.error}
            pendingId={
              updateProviderStatus.isPending
                ? updateProviderStatus.variables?.id
                : undefined
            }
            onRetry={() => void providers.refetch()}
            onToggle={(item) =>
              updateProviderStatus.mutate({
                id: item.id,
                isActive: !item.isActive,
              })
            }
          />
        </>
      )}
    </div>
  );
}
