"use client";

import { useState, type FormEvent } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { ProviderPageSkeleton } from "@/components/ui/ProviderSkeletons";
import { getApiErrorMessage } from "@/lib/api";
import { useActiveMerchant } from "@/lib/hooks/useActiveMerchant";
import { useProviders, useRegisterProvider, useUpdateProviderStatus } from "@/lib/hooks/useProviders";

const providerOptions = ["paystack", "flutterwave", "monnify"];

function displayName(value: string) {
  return value.charAt(0).toUpperCase() + value.slice(1).toLowerCase();
}

function formatDate(value?: string) {
  if (!value) return "—";
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "—" : date.toLocaleDateString("en-GB", { dateStyle: "medium" });
}


export default function ProvidersPage() {
  const { merchantId } = useActiveMerchant();
  const providers = useProviders();
  const registerProvider = useRegisterProvider();
  const updateProviderStatus = useUpdateProviderStatus();
  const [provider, setProvider] = useState('');

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = {
      provider: provider
    }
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
            <p className="mt-1 text-sm text-muted-foreground">New providers are registered as inactive.</p>
            <form onSubmit={submit} className="mt-4 flex flex-wrap gap-3">
              <select
                aria-label="Payment provider"
                value={provider}
                onChange={(event) => setProvider(event.target.value)}
                className="h-10 min-w-52 rounded-lg border border-input bg-background px-3 text-sm outline-none focus:border-primary focus:ring-3 focus:ring-ring/10"
              >
                {providerOptions.map((item) => <option key={item} value={item}>{displayName(item)}</option>)}
              </select>
              <button
                type="submit"
                disabled={registerProvider.isPending}
                className="h-10 cursor-pointer rounded-lg bg-primary px-4 text-sm font-semibold text-primary-foreground hover:bg-primary-hover disabled:cursor-wait disabled:opacity-60"
              >
                {registerProvider.isPending ? "Registering…" : "Register provider"}
              </button>
            </form>
            {registerProvider.error && <p role="alert" className="mt-3 text-sm text-destructive">{getApiErrorMessage(registerProvider.error)}</p>}
          </section>

          <section className="overflow-hidden rounded-xl border border-border bg-card shadow-xs">
            {providers.error ? (
              <div className="px-4 py-10 text-center">
                <p role="alert" className="text-sm text-destructive">{getApiErrorMessage(providers.error)}</p>
                <button type="button" onClick={() => void providers.refetch()} className="mt-2 cursor-pointer text-sm font-medium text-primary hover:underline">Try again</button>
              </div>
            ) : (
              <Table aria-label="Registered payment providers" aria-busy={providers.isFetching}>
                <TableHeader className="bg-muted">
                  <TableRow>
                    <TableHead>Provider</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Registered</TableHead>
                    <TableHead className="text-right">Action</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {providers.data?.length ? providers.data.map((item) => {
                    const pending = updateProviderStatus.isPending && updateProviderStatus.variables?.id === item.id;
                    return (
                      <TableRow key={item.id}>
                        <TableCell className="font-semibold">{displayName(item.provider)}</TableCell>
                        <TableCell>
                          <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${item.isActive ? "bg-success-bg text-success" : "bg-muted text-muted-foreground"}`}>
                            {item.isActive ? "Active" : "Inactive"}
                          </span>
                        </TableCell>
                        <TableCell>{formatDate(item.createdAt)}</TableCell>
                        <TableCell className="text-right">
                          <button
                            type="button"
                            disabled={pending}
                            onClick={() => updateProviderStatus.mutate({ id: item.id, isActive: !item.isActive })}
                            className="h-8 cursor-pointer rounded-md border border-border px-3 text-xs font-semibold hover:bg-muted disabled:cursor-wait disabled:opacity-60"
                          >
                            {pending ? "Saving…" : item.isActive ? "Disable" : "Enable"}
                          </button>
                        </TableCell>
                      </TableRow>
                    );
                  }) : (
                    <TableRow><TableCell colSpan={4} className="py-10 text-center text-muted-foreground">No providers registered for this merchant.</TableCell></TableRow>
                  )}
                </TableBody>
              </Table>
            )}
          </section>
        </>
      )}
    </div>
  );
}
