"use client";

import { useState, type FormEvent } from "react";
import { getApiErrorMessage } from "@/lib/api";
import { useActiveMerchant } from "@/lib/hooks/useActiveMerchant";
import { useCreateCheckoutSession } from "@/lib/hooks/useCheckoutSessions";
import type { CheckoutSessionResponse } from "@/lib/interfaces/merchant-interface";

function checkoutUrl(response: CheckoutSessionResponse) {
  return response.checkoutUrl ?? response.checkoutSessionUrl ?? response.checkoutLink ?? response.url;
}

export default function CreateCheckoutSessionModal({ onClose }: { onClose: () => void }) {
  const { merchantId } = useActiveMerchant();
  const createSession = useCreateCheckoutSession();
  const [created, setCreated] = useState<CheckoutSessionResponse | null>(null);
  const [createdLink, setCreatedLink] = useState("");
  const [copied, setCopied] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const values = new FormData(event.currentTarget);
    const orderId = String(values.get("orderId") ?? "").trim();
    try {
      const result = await createSession.mutateAsync({
        amount: Number(values.get("amount")),
        currency: String(values.get("currency") ?? "").trim().toUpperCase(),
        reference: String(values.get("reference") ?? "").trim(),
        idempotencyKey: crypto.randomUUID(),
        ...(orderId ? { metadata: { orderId } } : {}),
      });
      setCreated(result);
      setCreatedLink("");
      const returnedUrl = checkoutUrl(result);
      const token = result.checkoutToken ?? result.guestToken ?? result.token;
      const checkoutBase = process.env.NEXT_PUBLIC_CHECKOUT_URL ??
        (window.location.hostname === "localhost" ? "http://localhost:3300/checkout" : "");
      if (returnedUrl || (token && checkoutBase)) {
        try {
          const link = new URL(returnedUrl || checkoutBase, checkoutBase || window.location.origin);
          if (!link.searchParams.has("merchantId") && !link.searchParams.has("merchant_id")) {
            link.searchParams.set("merchantId", merchantId);
          }
          if (token && !link.searchParams.has("checkoutToken") && !link.searchParams.has("token") && !link.searchParams.has("guestToken")) {
            link.searchParams.set("checkoutToken", token);
          }
          setCreatedLink(link.toString());
        } catch {
          setCreatedLink(returnedUrl ?? "");
        }
      }
    } catch {
      // Leave the entered order details available for correction or retry.
    }
  }

  async function copyUrl(value: string) {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  const url = createdLink || undefined;

  return (
    <div
      className="fixed inset-0 z-50 grid place-items-center overflow-y-auto bg-overlay/50 p-4"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="create-checkout-session-title"
        className="w-full max-w-xl rounded-xl border border-border bg-card p-5 shadow-xl sm:p-6"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 id="create-checkout-session-title" className="text-lg font-semibold">
              {created ? "Checkout session ready" : "Create checkout session"}
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              {created
                ? "Share this 15-minute checkout link with your customer."
                : "Set the agreed amount for this booking or order. The customer will enter their contact details in checkout."}
            </p>
          </div>
          <button type="button" onClick={onClose} aria-label="Close" className="cursor-pointer rounded-md px-2 py-1 text-muted-foreground hover:bg-muted hover:text-foreground">✕</button>
        </div>

        {created ? (
          <div className="mt-5 grid gap-4">
            {url ? (
              <>
                <label className="grid gap-1.5 text-sm font-medium">
                  Checkout link
                  <input readOnly value={url} onFocus={(event) => event.currentTarget.select()} className="h-10 rounded-lg border border-input bg-background px-3 text-sm" />
                </label>
                <div className="flex flex-wrap gap-2">
                  <button type="button" onClick={() => void copyUrl(url)} className="h-9 cursor-pointer rounded-lg bg-primary px-3 text-sm font-semibold text-primary-foreground hover:bg-primary-hover">{copied ? "Copied" : "Copy link"}</button>
                  <a href={url} target="_blank" rel="noreferrer" className="inline-flex h-9 items-center rounded-lg border border-border px-3 text-sm font-semibold hover:bg-muted">Open checkout</a>
                </div>
              </>
            ) : created.token || created.checkoutToken ? (
              <div className="grid gap-1.5 text-sm">
                <span className="font-medium">Checkout token</span>
                <code className="break-all rounded-lg border border-border bg-background p-3 text-xs">{created.token ?? created.checkoutToken}</code>
                <p className="text-xs text-muted-foreground">The API returned a token without a checkout URL.</p>
              </div>
            ) : (
              <p role="alert" className="rounded-lg border border-warning/40 bg-warning-bg p-3 text-sm text-warning">Session created, but the response did not include a checkout URL or token.</p>
            )}
            {created.expiresAt && <p className="text-xs text-muted-foreground">Expires {new Date(created.expiresAt).toLocaleString()}</p>}
            {created.id && <p className="text-xs text-muted-foreground">Session ID: <code>{created.id}</code></p>}
            <button type="button" onClick={onClose} className="mt-1 h-10 cursor-pointer rounded-lg border border-border px-4 text-sm font-semibold hover:bg-muted">Done</button>
          </div>
        ) : (
          <form onSubmit={submit} className="mt-5 grid gap-4 sm:grid-cols-2">
            <label className="grid gap-1.5 text-sm font-medium">
              Amount
              <input name="amount" type="number" min="0.01" step="0.01" inputMode="decimal" required placeholder="1500.50" className="h-10 rounded-lg border border-input bg-background px-3 text-sm" />
            </label>
            <label className="grid gap-1.5 text-sm font-medium">
              Currency
              <input name="currency" required minLength={3} maxLength={3} pattern="[A-Za-z]{3}" defaultValue="NGN" className="h-10 rounded-lg border border-input bg-background px-3 text-sm uppercase" />
            </label>
            <label className="grid gap-1.5 text-sm font-medium sm:col-span-2">
              Booking or order reference
              <input name="reference" required maxLength={120} placeholder="BOOKING-123456" className="h-10 rounded-lg border border-input bg-background px-3 text-sm" />
            </label>
            <label className="grid gap-1.5 text-sm font-medium sm:col-span-2">
              Order ID <span className="font-normal text-muted-foreground">(optional metadata)</span>
              <input name="orderId" maxLength={120} placeholder="42" className="h-10 rounded-lg border border-input bg-background px-3 text-sm" />
            </label>
            <p className="text-xs text-muted-foreground sm:col-span-2">
              Each checkout session expires after 15 minutes. Keep secrets and sensitive customer data out of metadata.
            </p>
            {createSession.error && <p role="alert" className="text-sm text-destructive sm:col-span-2">{getApiErrorMessage(createSession.error)}</p>}
            <div className="flex justify-end gap-2 sm:col-span-2">
              <button type="button" onClick={onClose} className="h-10 cursor-pointer rounded-lg border border-border px-4 text-sm font-semibold hover:bg-muted">Cancel</button>
              <button type="submit" disabled={createSession.isPending} className="h-10 cursor-pointer rounded-lg bg-primary px-4 text-sm font-semibold text-primary-foreground hover:bg-primary-hover disabled:cursor-wait disabled:opacity-60">{createSession.isPending ? "Creating…" : "Create session"}</button>
            </div>
          </form>
        )}
      </section>
    </div>
  );
}
