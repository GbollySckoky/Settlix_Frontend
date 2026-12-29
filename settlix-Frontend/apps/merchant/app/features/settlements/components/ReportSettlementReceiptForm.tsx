"use client";

import { useState, type FormEvent } from "react";

export default function ReportSettlementReceiptForm({
  isPending,
  onReport,
}: {
  isPending: boolean;
  onReport: (amount: string) => Promise<unknown>;
}) {
  const [receivedAmount, setReceivedAmount] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    try {
      await onReport(receivedAmount.trim());
      setReceivedAmount("");
    } catch {
      // Keep the value in place so it can be corrected or retried.
    }
  }

  return (
    <section className="rounded-xl border border-border bg-card p-4 shadow-xs">
      <h2 className="font-semibold">Report received amount</h2>
      <p className="mt-1 text-sm text-muted-foreground">
        Owner or finance members can record the amount received. This is a
        merchant report, not bank confirmation.
      </p>
      <form onSubmit={submit} className="mt-4 flex flex-col gap-3 sm:flex-row">
        <label className="grid flex-1 gap-1.5 text-xs font-medium text-muted-foreground">
          Received amount
          <input
            required
            inputMode="decimal"
            pattern="[0-9]+([.][0-9]{1,2})?"
            value={receivedAmount}
            onChange={(event) => setReceivedAmount(event.target.value)}
            placeholder="985.00"
            className="h-10 rounded-lg border border-input bg-background px-3 text-sm text-foreground"
          />
        </label>
        <button
          type="submit"
          disabled={isPending}
          className="h-10 cursor-pointer self-end rounded-lg bg-primary px-4 text-sm font-semibold text-primary-foreground hover:bg-primary-hover disabled:cursor-wait disabled:opacity-60"
        >
          {isPending ? "Saving…" : "Report receipt"}
        </button>
      </form>
    </section>
  );
}
