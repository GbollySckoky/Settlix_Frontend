"use client";

import Link from "next/link";
import { useState } from "react";
import { MerchantLogo } from "@/app/components/MerchantLogo";
import { sideBarData } from "@/app/components/data";
import { useMerchants } from "@/lib/hooks/useMerchantManagement";
import { useActiveMerchant } from "@/lib/hooks/useActiveMerchant";
import { useMerchantMe } from "@/lib/hooks/useMerchantManagement";
import { hasMerchantPermission, permissionForMerchantPath } from "@/lib/permissions";

export default function Sidebar({ activeSection }: { activeSection: string }) {
  const merchants = useMerchants();
  const { merchantId, selectMerchant } = useActiveMerchant();
  const membership = useMerchantMe(merchantId);
  const [selectorOpen, setSelectorOpen] = useState(false);
  const activeMerchant = merchants.data?.data.find(({ id }) => id === merchantId);

  return (
    <aside className="h-dvh w-56 shrink-0 overflow-y-auto bg-sidebar px-3.75 py-6 text-primary-foreground">
      <Link
        href="/"
        className="ml-2.5 flex items-center gap-2.5 text-[26px] font-bold leading-8.5 tracking-tight"
      >
        <MerchantLogo />
      </Link>

      <div className="relative mx-1 mt-5">
        <button
          type="button"
          aria-haspopup="listbox"
          aria-expanded={selectorOpen}
          onClick={() => setSelectorOpen((open) => !open)}
          className="flex h-14 w-full cursor-pointer items-center gap-2.5 rounded-xl bg-[var(--sidebar-panel)] px-2.5 text-left hover:bg-sidebar-accent focus-visible:outline-2 focus-visible:outline-sidebar-ring"
        >
          <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-success-bg text-sm font-bold text-success">
            {(activeMerchant?.businessName?.[0] ?? "M").toUpperCase()}
          </span>
          <span className="min-w-0 flex-1 truncate text-sm font-semibold text-primary-foreground">
            {activeMerchant?.businessName ?? (merchants.isPending ? "Loading…" : "Select merchant")}
          </span>
          <svg aria-hidden="true" className="shrink-0 text-sidebar-muted" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d={selectorOpen ? "m6 15 6-6 6 6" : "m6 9 6 6 6-6"} />
          </svg>
        </button>
        {selectorOpen && (
          <div className="absolute left-0 right-0 top-[calc(100%+6px)] z-30 max-h-64 overflow-y-auto rounded-xl border border-sidebar-border bg-sidebar p-1.5 shadow-lg" role="listbox" aria-label="Select merchant">
            {merchants.isPending && <p className="px-3 py-2 text-xs text-sidebar-muted">Loading merchants…</p>}
            {merchants.error && <p className="px-3 py-2 text-xs text-sidebar-muted">Could not load merchants.</p>}
            {!merchants.isPending && !merchants.error && merchants.data?.data.length === 0 && (
              <Link href="/merchants" onClick={() => setSelectorOpen(false)} className="block rounded-lg px-3 py-2 text-xs text-sidebar-foreground hover:bg-sidebar-accent">Create a merchant</Link>
            )}
            {merchants.data?.data.map((merchant) => (
              <button
                type="button"
                role="option"
                aria-selected={merchant.id === merchantId}
                key={merchant.id}
                onClick={() => {
                  selectMerchant(merchant.id);
                  setSelectorOpen(false);
                }}
                className={`block w-full cursor-pointer truncate rounded-lg px-3 py-2 text-left text-xs hover:bg-sidebar-accent ${merchant.id === merchantId ? "bg-sidebar-accent font-semibold text-primary-foreground" : "text-sidebar-foreground"}`}
              >
                {merchant.businessName}
              </button>
            ))}
          </div>
        )}
      </div>

      <nav aria-label="Merchant" className="mt-7 space-y-7">
        {sideBarData.map(({ group, items }) => {
          const visibleItems = items.filter(({ href }) => {
            const permission = permissionForMerchantPath(href);
            return !merchantId || !permission || hasMerchantPermission(membership.data?.role, permission);
          });
          if (!visibleItems.length) return null;
          return (
          <section key={group}>
            <h2 className="mb-2 px-3 text-[11px] font-semibold leading-4 tracking-[0.12em] text-sidebar-muted uppercase">
              {group}
            </h2>
            <ul className="space-y-1">
              {visibleItems.map(({ title, slug, href, icon }) => {
                const active = activeSection === slug;
                return (
                  <li key={slug}>
                    <Link
                      href={href}
                      aria-current={active ? "page" : undefined}
                      className={`flex h-11 items-center gap-3.25 rounded-[9px] px-3 text-sm font-medium transition-colors hover:bg-sidebar-accent hover:text-primary-foreground focus-visible:outline-2 focus-visible:outline-sidebar-ring ${
                        active
                          ? "bg-primary font-semibold text-primary-foreground"
                          : "text-sidebar-foreground"
                      }`}
                    >
                      <svg
                        aria-hidden="true"
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.7"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d={icon} />
                      </svg>
                      {title}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </section>
          );
        })}
      </nav>
    </aside>
  );
}
