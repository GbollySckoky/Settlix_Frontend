"use client";

import { useState, type FormEvent } from "react";
import { LedgerPageSkeleton } from "@/components/ui/LedgerSkeletons";
import { getApiErrorMessage } from "@/lib/api";
import { useActiveMerchant } from "@/lib/hooks/useActiveMerchant";
import { useCreateLedgerAccount, useLedger } from "@/lib/hooks/useLedger";
import type { LedgerView } from "@/lib/interfaces/merchant-interface";
import { hasMerchantPermission } from "@/lib/permissions";
import { useMerchantMe } from "@/lib/hooks/useMerchantManagement";
import LedgerTable from "./components/LedgerTable";

const views: LedgerView[] = ["accounts", "entries", "journals"];
const pageSize = 20;

function dateTime(value: string) {
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? "—"
    : date.toLocaleString("en-GB", { dateStyle: "medium", timeStyle: "short" });
}

export default function LedgerPage() {
  const { merchantId } = useActiveMerchant();
  const membership = useMerchantMe(merchantId);
  const canManageLedger = hasMerchantPermission(membership.data?.role, "ledger.manage");
  const [view, setView] = useState<LedgerView>("accounts");
  const [page, setPage] = useState(1);
  const [createOpen, setCreateOpen] = useState(false);
  const ledger = useLedger(view, { page, limit: pageSize });
  const createAccount = useCreateLedgerAccount();

  function changeView(nextView: LedgerView) {
    setView(nextView);
    setPage(1);
  }

  function submitAccount(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const values = new FormData(event.currentTarget);
    createAccount.mutate(
      {
        name: String(values.get("name")).trim(),
        code: String(values.get("code")).trim(),
        type: String(values.get("type")).trim(),
        currency: String(values.get("currency")).trim().toUpperCase(),
        merchantProviderId:
          String(values.get("merchantProviderId") ?? "").trim() || null,
      },
      { onSuccess: () => setCreateOpen(false) },
    );
  }

  if (ledger.isPending && merchantId) return <LedgerPageSkeleton />;

  const columns =
    view === "accounts"
      ? ["Account", "Code", "Type", "Currency", "Status", "Created"]
      : view === "entries"
        ? [
            "Created",
            "Direction",
            "Amount",
            "Description",
            "Account ID",
            "Journal ID",
          ]
        : [
            "Reference",
            "Type",
            "Currency",
            "Description",
            "Created",
            "Payment ID",
          ];

  const rows =
    ledger.data?.view === "accounts"
      ? ledger.data.data.map((account) => ({
          id: account.id,
          cells: [
            account.name,
            account.code,
            account.type,
            account.currency,
            <span
              key="status"
              className={
                account.isActive ? "text-success" : "text-muted-foreground"
              }
            >
              {account.isActive ? "Active" : "Inactive"}
            </span>,
            dateTime(account.createdAt),
          ],
        }))
      : ledger.data?.view === "entries"
        ? ledger.data.data.map((entry) => ({
            id: entry.id,
            cells: [
              dateTime(entry.createdAt),
              entry.direction,
              <span key="amount" className="font-medium tabular-nums">
                {entry.amount}
              </span>,
              entry.description || "—",
              entry.ledgerAccountId,
              entry.journalEntryId,
            ],
          }))
        : ledger.data?.view === "journals"
          ? ledger.data.data.map((journal) => ({
              id: journal.id,
              cells: [
                journal.reference,
                journal.type,
                journal.currency,
                journal.description || "—",
                dateTime(journal.createdAt),
                journal.paymentId || "—",
              ],
            }))
          : [];

  return (
    <div className="page-layout">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="page-title">Ledger</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Financial ledger management for the selected merchant.
          </p>
        </div>
        {merchantId && view === "accounts" && canManageLedger && (
          <button
            type="button"
            onClick={() => setCreateOpen(true)}
            className="h-10 cursor-pointer rounded-lg bg-primary px-4 text-sm font-semibold text-primary-foreground hover:bg-primary-hover"
          >
            Create account
          </button>
        )}
      </div>

      {!merchantId ? (
        <section className="rounded-xl border border-border bg-card px-4 py-10 text-center text-sm text-muted-foreground shadow-xs">
          Select a merchant from the sidebar to view its ledger.
        </section>
      ) : ledger.error ? (
        <section className="rounded-xl border border-border bg-card px-4 py-10 text-center shadow-xs">
          <p role="alert" className="text-sm text-destructive">
            {getApiErrorMessage(ledger.error)}
          </p>
          <button
            type="button"
            onClick={() => void ledger.refetch()}
            className="mt-2 cursor-pointer text-sm font-medium text-primary hover:underline"
          >
            Try again
          </button>
        </section>
      ) : (
        <section className="overflow-hidden rounded-xl border border-border bg-card shadow-xs">
          <nav
            aria-label="Ledger views"
            className="flex gap-5 border-b border-border px-4 pt-4 text-sm font-medium sm:px-5"
          >
            {views.map((item) => (
              <button
                key={item}
                type="button"
                aria-current={view === item ? "page" : undefined}
                onClick={() => changeView(item)}
                className={`cursor-pointer border-b-2 px-1 pb-3 capitalize ${view === item ? "border-primary text-primary" : "border-transparent text-muted-foreground hover:text-foreground"}`}
              >
                {item}
              </button>
            ))}
          </nav>
          <LedgerTable
            view={view}
            columns={columns}
            rows={rows}
            isPending={ledger.isPending}
            isFetching={ledger.isFetching}
            page={page}
            total={ledger.data?.pagination.total ?? 0}
            totalPages={ledger.data?.pagination.totalPages ?? 1}
            onPageChange={setPage}
          />
        </section>
      )}

      {createOpen && canManageLedger && (
        <div
          className="fixed inset-0 z-50 grid place-items-center bg-overlay/50 p-4"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setCreateOpen(false);
          }}
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="create-ledger-account-title"
            className="w-full max-w-lg rounded-2xl border border-border bg-card p-6 shadow-xl"
          >
            <h2
              id="create-ledger-account-title"
              className="text-xl font-semibold"
            >
              Create ledger account
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Add an account to this merchant’s ledger.
            </p>
            <form onSubmit={submitAccount} className="mt-6 grid gap-4">
              <label className="grid gap-1.5 text-sm font-medium">
                Account name
                <input
                  required
                  name="name"
                  className="h-10 rounded-lg border border-input bg-background px-3 outline-none focus:border-primary focus:ring-3 focus:ring-ring/10"
                />
              </label>
              <label className="grid gap-1.5 text-sm font-medium">
                Code
                <input
                  required
                  name="code"
                  className="h-10 rounded-lg border border-input bg-background px-3 outline-none focus:border-primary focus:ring-3 focus:ring-ring/10"
                />
              </label>
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="grid gap-1.5 text-sm font-medium">
                  Type
                  <input
                    required
                    name="type"
                    placeholder="ASSET"
                    className="h-10 rounded-lg border border-input bg-background px-3 outline-none focus:border-primary focus:ring-3 focus:ring-ring/10"
                  />
                </label>
                <label className="grid gap-1.5 text-sm font-medium">
                  Currency
                  <input
                    required
                    name="currency"
                    placeholder="NGN"
                    maxLength={3}
                    className="h-10 rounded-lg border border-input bg-background px-3 uppercase outline-none focus:border-primary focus:ring-3 focus:ring-ring/10"
                  />
                </label>
              </div>
              <label className="grid gap-1.5 text-sm font-medium">
                Merchant provider ID{" "}
                <span className="text-xs font-normal text-muted-foreground">
                  Optional
                </span>
                <input
                  name="merchantProviderId"
                  className="h-10 rounded-lg border border-input bg-background px-3 outline-none focus:border-primary focus:ring-3 focus:ring-ring/10"
                />
              </label>
              {createAccount.error && (
                <p role="alert" className="text-sm text-destructive">
                  {getApiErrorMessage(createAccount.error)}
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
                  disabled={createAccount.isPending}
                  className="h-10 cursor-pointer rounded-lg bg-primary px-4 text-sm font-semibold text-primary-foreground hover:bg-primary-hover disabled:cursor-wait disabled:opacity-60"
                >
                  {createAccount.isPending ? "Creating…" : "Create account"}
                </button>
              </div>
            </form>
          </section>
        </div>
      )}
    </div>
  );
}
