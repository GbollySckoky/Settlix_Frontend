"use client";

import { useState, type FormEvent } from "react";
import { getApiErrorMessage } from "@/lib/api";
import { useActiveMerchant } from "@/lib/hooks/useActiveMerchant";
import {
  useCreateMerchantApiKey,
  useMerchantApiKeys,
  useRevokeMerchantApiKey,
} from "@/lib/hooks/useApiKeys";
import type { CreateMerchantApiKeyResponse } from "@/lib/interfaces/merchant-interface";

function dateLabel(value: string | null | undefined) {
  if (!value) return "Never";
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? "—"
    : date.toLocaleString("en-GB", { dateStyle: "medium", timeStyle: "short" });
}

export default function ApiKeysPage() {
  const { merchantId } = useActiveMerchant();
  const keys = useMerchantApiKeys();
  const createKey = useCreateMerchantApiKey();
  const revokeKey = useRevokeMerchantApiKey();
  const [formOpen, setFormOpen] = useState(false);
  const [createdKey, setCreatedKey] = useState<CreateMerchantApiKeyResponse | null>(null);
  const [copied, setCopied] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const values = new FormData(form);
    const expiresAt = String(values.get("expiresAt") ?? "");
    try {
      const result = await createKey.mutateAsync({
        name: String(values.get("name") ?? "").trim(),
        environment: String(values.get("environment")) as "TEST" | "LIVE",
        expiresAt: new Date(expiresAt).toISOString(),
      });
      setCreatedKey(result);
      setCopied(false);
      form.reset();
      setFormOpen(false);
    } catch {
      // Keep the form values so the owner can correct the request or retry.
    }
  }

  async function copySecret(secret: string) {
    try {
      await navigator.clipboard.writeText(secret);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="page-layout">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="page-title">API keys</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Create and revoke credentials used by your merchant integrations.
          </p>
        </div>
        {merchantId && (
          <button
            type="button"
            aria-expanded={formOpen}
            onClick={() => setFormOpen((open) => !open)}
            className="h-10 cursor-pointer rounded-lg bg-primary px-4 text-sm font-semibold text-primary-foreground hover:bg-primary-hover"
          >
            {formOpen ? "Cancel" : "Create API key"}
          </button>
        )}
      </div>

      {!merchantId ? (
        <section className="rounded-xl border border-border bg-card px-4 py-10 text-center text-sm text-muted-foreground shadow-xs">
          Select a merchant from the sidebar to manage API keys.
        </section>
      ) : (
        <>
          {formOpen && (
            <form onSubmit={submit} className="grid gap-4 rounded-xl border border-border bg-card p-4 shadow-xs sm:grid-cols-3 sm:items-end">
              <label className="grid gap-1.5 text-sm font-medium">
                Key name
                <input name="name" required maxLength={100} placeholder="Production backend" className="h-10 rounded-lg border border-input bg-background px-3 text-sm" />
              </label>
              <label className="grid gap-1.5 text-sm font-medium">
                Environment
                <select name="environment" required defaultValue="TEST" className="h-10 rounded-lg border border-input bg-background px-3 text-sm">
                  <option value="TEST">Test</option>
                  <option value="LIVE">Live</option>
                </select>
              </label>
              <label className="grid gap-1.5 text-sm font-medium">
                Expires at
                <input name="expiresAt" type="datetime-local" required min={new Date().toISOString().slice(0, 16)} className="h-10 rounded-lg border border-input bg-background px-3 text-sm" />
              </label>
              <p className="text-xs text-muted-foreground sm:col-span-2">
                The secret is returned once. Copy and store it securely after creation.
              </p>
              <button type="submit" disabled={createKey.isPending} className="h-10 cursor-pointer rounded-lg bg-primary px-4 text-sm font-semibold text-primary-foreground hover:bg-primary-hover disabled:cursor-wait disabled:opacity-60">
                {createKey.isPending ? "Creating…" : "Create key"}
              </button>
              {createKey.error && <p role="alert" className="text-sm text-destructive sm:col-span-3">{getApiErrorMessage(createKey.error)}</p>}
            </form>
          )}

          {createdKey && (
            <section className="rounded-xl border border-success/40 bg-success-bg p-4 shadow-xs" aria-live="polite">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h2 className="font-semibold">API key created</h2>
                  <p className="mt-1 text-sm text-muted-foreground">
                    This secret is shown only once. Copy it now and store it securely.
                  </p>
                </div>
                <button type="button" onClick={() => setCreatedKey(null)} className="cursor-pointer text-sm font-semibold text-primary hover:underline">Dismiss</button>
              </div>
              {(createdKey.secret || createdKey.key) ? (
                <div className="mt-3 flex flex-wrap items-center gap-2">
                  <code className="min-w-0 flex-1 break-all rounded-lg border border-border bg-background px-3 py-2 text-sm">{createdKey.secret ?? createdKey.key}</code>
                  <button type="button" onClick={() => void copySecret((createdKey.secret ?? createdKey.key)!)} className="h-9 cursor-pointer rounded-lg border border-border bg-card px-3 text-sm font-semibold hover:bg-muted">{copied ? "Copied" : "Copy secret"}</button>
                </div>
              ) : (
                <p role="alert" className="mt-3 text-sm text-destructive">The API did not return a key secret. Check the response before closing this message.</p>
              )}
            </section>
          )}

          <section className="overflow-hidden rounded-xl border border-border bg-card shadow-xs">
            {keys.error ? (
              <div className="px-4 py-10 text-center">
                <p role="alert" className="text-sm text-destructive">{getApiErrorMessage(keys.error)}</p>
                <button type="button" onClick={() => void keys.refetch()} className="mt-2 cursor-pointer text-sm font-medium text-primary hover:underline">Try again</button>
              </div>
            ) : keys.isPending ? (
              <p className="px-4 py-10 text-center text-sm text-muted-foreground" role="status">Loading API keys…</p>
            ) : !keys.data?.length ? (
              <p className="px-4 py-10 text-center text-sm text-muted-foreground">No API keys have been created for this merchant.</p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full min-w-[680px] text-left text-sm">
                  <thead className="bg-muted text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                    <tr><th className="px-4 py-3">Name</th><th className="px-4 py-3">Environment</th><th className="px-4 py-3">Key</th><th className="px-4 py-3">Created</th><th className="px-4 py-3">Expires</th><th className="px-4 py-3 text-right">Action</th></tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {keys.data.map((key) => (
                      <tr key={key.id}>
                        <td className="px-4 py-3 font-medium">{key.name}</td>
                        <td className="px-4 py-3"><span className={`rounded-full px-2 py-1 text-xs font-semibold ${key.environment === "LIVE" ? "bg-warning-bg text-warning" : "bg-muted text-muted-foreground"}`}>{key.environment}</span></td>
                        <td className="px-4 py-3 font-mono text-xs">{key.keyPrefix || "••••••••"}</td>
                        <td className="px-4 py-3 text-muted-foreground">{dateLabel(key.createdAt)}</td>
                        <td className="px-4 py-3 text-muted-foreground">{dateLabel(key.expiresAt)}</td>
                        <td className="px-4 py-3 text-right">
                          <button type="button" disabled={revokeKey.isPending && revokeKey.variables === key.id} onClick={() => {
                            if (window.confirm(`Revoke the API key “${key.name}”? Applications using it will stop authenticating.`)) {
                              revokeKey.mutate(key.id);
                            }
                          }} className="h-8 cursor-pointer rounded-md border border-destructive/40 px-3 text-xs font-semibold text-destructive hover:bg-destructive/5 disabled:cursor-wait disabled:opacity-60">
                            {revokeKey.isPending && revokeKey.variables === key.id ? "Revoking…" : "Revoke"}
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        </>
      )}
    </div>
  );
}
