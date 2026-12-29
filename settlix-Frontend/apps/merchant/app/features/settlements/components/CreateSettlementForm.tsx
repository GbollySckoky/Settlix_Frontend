"use client";

import { useState, type FormEvent } from "react";
import type { CreateMerchantSettlementRequest } from "@/lib/interfaces/merchant-interface";

export default function CreateSettlementForm({
  isPending,
  onCreate,
}: {
  isPending: boolean;
  onCreate: (payload: CreateMerchantSettlementRequest) => Promise<unknown>;
}) {
  const [open, setOpen] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const values = new FormData(event.currentTarget);
    const paymentIds = String(values.get("paymentIds") ?? "")
      .split(/[\s,]+/)
      .map((value) => value.trim())
      .filter(Boolean);
    if (!paymentIds.length) return;
    try {
      await onCreate({
        reference: String(values.get("reference") ?? "").trim(),
        paymentIds,
        feeAmount: String(values.get("feeAmount") ?? "").trim(),
      });
      event.currentTarget.reset();
      setOpen(false);
    } catch {
      // Keep the entered batch available so the user can correct or retry it.
    }
  }

  return (
    <section className="rounded-xl border border-border bg-card p-4 shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-semibold">Record a settlement batch</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Select successful payments from one gateway and currency. This
            records a batch; it does not transfer funds.
          </p>
        </div>
        <button
          type="button"
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
          className="h-9 cursor-pointer rounded-lg bg-primary px-3 text-sm font-semibold text-primary-foreground hover:bg-primary-hover"
        >
          {open ? "Cancel" : "New settlement"}
        </button>
      </div>
      {open && (
        <form
          onSubmit={submit}
          className="mt-4 grid gap-3 border-t border-border pt-4 sm:grid-cols-2"
        >
          <label className="grid gap-1.5 text-xs font-medium text-muted-foreground">
            Reference
            <input
              name="reference"
              required
              maxLength={120}
              placeholder="SET-2026-001"
              className="h-10 rounded-lg border border-input bg-background px-3 text-sm text-foreground"
            />
          </label>
          <label className="grid gap-1.5 text-xs font-medium text-muted-foreground">
            Fee amount
            <input
              name="feeAmount"
              required
              inputMode="decimal"
              pattern="[0-9]+([.][0-9]{1,2})?"
              placeholder="15.00"
              className="h-10 rounded-lg border border-input bg-background px-3 text-sm text-foreground"
            />
          </label>
          <label className="grid gap-1.5 text-xs font-medium text-muted-foreground sm:col-span-2">
            Payment IDs
            <textarea
              name="paymentIds"
              required
              rows={3}
              placeholder="Paste payment IDs separated by commas or new lines"
              className="resize-y rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground"
            />
          </label>
          <div className="sm:col-span-2">
            <button
              type="submit"
              disabled={isPending}
              className="h-10 cursor-pointer rounded-lg bg-primary px-4 text-sm font-semibold text-primary-foreground hover:bg-primary-hover disabled:cursor-wait disabled:opacity-60"
            >
              {isPending ? "Recording…" : "Record settlement"}
            </button>
          </div>
        </form>
      )}
    </section>
  );
}
