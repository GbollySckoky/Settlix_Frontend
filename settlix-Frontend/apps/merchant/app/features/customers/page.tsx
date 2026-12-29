"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import CustomerTable from "./components/CustomerTable";
import { getApiErrorMessage } from "@/lib/api";
import { useCustomerByEmail, useCustomers } from "@/lib/hooks/useCustomers";
import { useActiveMerchant } from "@/lib/hooks/useActiveMerchant";
import type { CustomerFilters } from "@/lib/interfaces/merchant-interface";

const pageSize = 20;

function toIsoDate(value: FormDataEntryValue | null) {
  if (typeof value !== "string" || !value) return undefined;
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? undefined : date.toISOString();
}

export default function CustomersPage() {
  const { merchantId } = useActiveMerchant();
  const [filters, setFilters] = useState<CustomerFilters>({
    page: 1,
    limit: pageSize,
  });
  const [emailInput, setEmailInput] = useState("");
  const [lookupEmail, setLookupEmail] = useState("");
  const customers = useCustomers(filters);
  const customerLookup = useCustomerByEmail(lookupEmail);
  function submitFilters(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const values = new FormData(event.currentTarget);
    setFilters({
      page: 1,
      limit: pageSize,
      search: String(values.get("search") ?? "").trim() || undefined,
      email: String(values.get("email") ?? "").trim() || undefined,
      phone: String(values.get("phone") ?? "").trim() || undefined,
      createdFrom: toIsoDate(values.get("createdFrom")),
      createdTo: toIsoDate(values.get("createdTo")),
    });
  }

  function submitEmailLookup(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLookupEmail(emailInput.trim());
  }

  return (
    <div className="page-layout">
      <div>
        <h1 className="page-title">Customers</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Search and view customers for the selected merchant.
        </p>
      </div>

      {!merchantId ? (
        <section className="rounded-xl border border-border bg-card px-4 py-10 text-center text-sm text-muted-foreground shadow-xs">
          Select a merchant from the sidebar to view its customers.
        </section>
      ) : (
        <>
          <section className="rounded-xl border border-border bg-card p-4 shadow-xs">
            <h2 className="font-semibold">Find a customer by email</h2>
            <form
              onSubmit={submitEmailLookup}
              className="mt-3 flex flex-wrap gap-2"
            >
              <input
                type="email"
                name="lookupEmail"
                required
                value={emailInput}
                onChange={(event) => setEmailInput(event.target.value)}
                placeholder="customer@example.com"
                aria-label="Customer email address"
                className="h-10 min-w-0 flex-1 rounded-lg border border-input bg-background px-3 text-sm outline-none focus:border-primary focus:ring-3 focus:ring-ring/10 sm:max-w-md"
              />
              <button
                type="submit"
                disabled={customerLookup.isFetching}
                className="h-10 cursor-pointer rounded-lg bg-primary px-4 text-sm font-semibold text-primary-foreground hover:bg-primary-hover disabled:cursor-wait disabled:opacity-60"
              >
                {customerLookup.isFetching ? "Searching…" : "Find customer"}
              </button>
            </form>
            {customerLookup.error && (
              <p role="alert" className="mt-3 text-sm text-destructive">
                {getApiErrorMessage(customerLookup.error)}
              </p>
            )}
            {customerLookup.data && (
              <Link
                href={`/customers/${encodeURIComponent(customerLookup.data.id)}`}
                className="mt-3 block rounded-lg border border-border px-3 py-2 text-sm hover:bg-muted"
              >
                <span className="font-medium">
                  {[customerLookup.data.firstName, customerLookup.data.lastName]
                    .filter(Boolean)
                    .join(" ") || customerLookup.data.email}
                </span>
                <span className="ml-2 text-muted-foreground">
                  {customerLookup.data.email}
                </span>
              </Link>
            )}
          </section>

          <section className="overflow-hidden rounded-xl border border-border bg-card shadow-xs">
            <form
              onSubmit={submitFilters}
              className="grid gap-3 border-b border-border p-4 sm:grid-cols-2 xl:grid-cols-5"
            >
              <input
                name="search"
                defaultValue={filters.search}
                placeholder="Search name, email, or phone"
                aria-label="Search customers"
                className="h-10 rounded-lg border border-input bg-background px-3 text-sm outline-none focus:border-primary focus:ring-3 focus:ring-ring/10"
              />
              <input
                name="email"
                type="email"
                defaultValue={filters.email}
                placeholder="Email"
                aria-label="Filter by email"
                className="h-10 rounded-lg border border-input bg-background px-3 text-sm outline-none focus:border-primary focus:ring-3 focus:ring-ring/10"
              />
              <input
                name="phone"
                type="tel"
                defaultValue={filters.phone}
                placeholder="Phone"
                aria-label="Filter by phone"
                className="h-10 rounded-lg border border-input bg-background px-3 text-sm outline-none focus:border-primary focus:ring-3 focus:ring-ring/10"
              />
              <input
                name="createdFrom"
                type="datetime-local"
                aria-label="Created from"
                className="h-10 min-w-0 rounded-lg border border-input bg-background px-3 text-sm outline-none focus:border-primary focus:ring-3 focus:ring-ring/10"
              />
              <div className="flex gap-2">
                <input
                  name="createdTo"
                  type="datetime-local"
                  aria-label="Created to"
                  className="h-10 min-w-0 flex-1 rounded-lg border border-input bg-background px-3 text-sm outline-none focus:border-primary focus:ring-3 focus:ring-ring/10"
                />
                <button
                  type="submit"
                  className="h-10 cursor-pointer rounded-lg bg-primary px-3 text-sm font-semibold text-primary-foreground hover:bg-primary-hover"
                >
                  Apply
                </button>
              </div>
            </form>
          </section>
          <CustomerTable
            data={customers.data}
            isPending={customers.isPending}
            isFetching={customers.isFetching}
            error={customers.error}
            onRetry={() => void customers.refetch()}
            page={filters.page ?? 1}
            onPageChange={(page) =>
              setFilters((current) => ({ ...current, page }))
            }
          />
        </>
      )}
    </div>
  );
}
