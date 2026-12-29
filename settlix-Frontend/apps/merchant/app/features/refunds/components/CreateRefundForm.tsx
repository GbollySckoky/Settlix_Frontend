"use client";

import { useState, type FormEvent } from "react";
import type { CreateMerchantRefundRequest } from "@/lib/interfaces/merchant-interface";

export default function CreateRefundForm({
  isPending,
  onCreate,
}: {
  isPending: boolean;
  onCreate: (payload: CreateMerchantRefundRequest) => Promise<unknown>;
}) {
  const [open, setOpen] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const values = new FormData(form);
    try {
      await onCreate({
        paymentId: String(values.get("paymentId") ?? "").trim(),
        amount: String(values.get("amount") ?? "").trim(),
        reason: String(values.get("reason") ?? "").trim(),
        idempotencyKey: String(values.get("idempotencyKey") ?? "").trim(),
      });
      form.reset();
      setOpen(false);
    } catch {
      // Preserve entered values so the owner can correct or retry the request.
    }
  }

  return (
    <section className="rounded-xl border border-border bg-card p-4 shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-semibold">Request a refund</h2>
          <p className="mt-1 max-w-3xl text-sm text-muted-foreground">
            Submits a full or partial refund to the original gateway. This can
            move funds. Reuse the same idempotency key if retrying.
          </p>
        </div>
        <button
          type="button"
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
          className="h-9 cursor-pointer rounded-lg bg-primary px-3 text-sm font-semibold text-primary-foreground hover:bg-primary-hover"
        >
          {open ? "Cancel" : "New refund"}
        </button>
      </div>
      {open && (
        <form
          onSubmit={submit}
          className="mt-4 grid gap-3 border-t border-border pt-4 sm:grid-cols-2"
        >
          <label className="grid gap-1.5 text-xs font-medium text-muted-foreground">
            Payment ID
            <input
              name="paymentId"
              required
              placeholder="Payment ID"
              className="h-10 rounded-lg border border-input bg-background px-3 text-sm text-foreground"
            />
          </label>
          <label className="grid gap-1.5 text-xs font-medium text-muted-foreground">
            Amount
            <input
              name="amount"
              required
              inputMode="decimal"
              pattern="[0-9]+([.][0-9]{1,2})?"
              placeholder="1500.50"
              className="h-10 rounded-lg border border-input bg-background px-3 text-sm text-foreground"
            />
          </label>
          <label className="grid gap-1.5 text-xs font-medium text-muted-foreground">
            Reason
            <input
              name="reason"
              required
              maxLength={500}
              placeholder="Order cancelled"
              className="h-10 rounded-lg border border-input bg-background px-3 text-sm text-foreground"
            />
          </label>
          <label className="grid gap-1.5 text-xs font-medium text-muted-foreground">
            Idempotency key
            <input
              name="idempotencyKey"
              required
              maxLength={200}
              placeholder="refund-order-42-1"
              className="h-10 rounded-lg border border-input bg-background px-3 text-sm text-foreground"
            />
          </label>
          <div className="sm:col-span-2">
            <button
              type="submit"
              disabled={isPending}
              className="h-10 cursor-pointer rounded-lg bg-primary px-4 text-sm font-semibold text-primary-foreground hover:bg-primary-hover disabled:cursor-wait disabled:opacity-60"
            >
              {isPending ? "Submitting…" : "Submit refund request"}
            </button>
          </div>
        </form>
      )}
    </section>
  );
}
