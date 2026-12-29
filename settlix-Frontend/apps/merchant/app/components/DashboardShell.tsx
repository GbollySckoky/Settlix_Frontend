"use client";

import { useState, useSyncExternalStore, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import Sidebar from "@/app/components/Sidebar";
import Header from "@/app/components/Header";
import { sideBarData } from "@/app/components/data";
import { ActiveMerchantProvider } from "@/lib/hooks/useActiveMerchant";
import { useActiveMerchant } from "@/lib/hooks/useActiveMerchant";
import { useMerchantMe } from "@/lib/hooks/useMerchantManagement";
import { hasMerchantPermission, permissionForMerchantPath } from "@/lib/permissions";

const desktop = "(min-width: 768px)";

function subscribe(listener: () => void) {
  const media = window.matchMedia(desktop);
  media.addEventListener("change", listener);
  return () => media.removeEventListener("change", listener);
}

const sidebarItems = sideBarData.flatMap(({ items }) => items);

function AccessGuard({ pathname, children }: { pathname: string; children: ReactNode }) {
  const { merchantId } = useActiveMerchant();
  const membership = useMerchantMe(merchantId);
  const permission = permissionForMerchantPath(pathname);

  if (!merchantId || !permission) return children;
  if (membership.isPending) {
    return <div className="page-layout" role="status">Checking your merchant access…</div>;
  }
  if (!membership.data || !hasMerchantPermission(membership.data.role, permission)) {
    return (
      <section className="page-layout">
        <div className="rounded-xl border border-border bg-card px-5 py-10 text-center shadow-xs">
          <h1 className="text-lg font-semibold">Access unavailable</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Your role does not have access to this merchant page.
          </p>
        </div>
      </section>
    );
  }
  return children;
}

export default function DashboardShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const current = sidebarItems.find(
    ({ href }) => href === pathname || (href !== "/" && pathname.startsWith(`${href}/`)),
  );
  const title =
    current?.title ??
    (pathname.startsWith("/merchants/")
      ? "Merchant details"
      : pathname.startsWith("/merchants")
        ? "Merchants"
        : pathname.startsWith("/audit-logs/")
          ? "Audit log details"
          : "Overview");
  const wide = useSyncExternalStore(
    subscribe,
    () => window.matchMedia(desktop).matches,
    () => false,
  );
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const open = wide ? !collapsed : mobileOpen;

  return (
    <ActiveMerchantProvider>
    <div
      className="flex min-h-dvh bg-background"
      onKeyDown={(event) => {
        if (event.key === "Escape") setMobileOpen(false);
      }}
    >
      {open && !wide && (
        <button
          aria-label="Close sidebar"
          className="fixed inset-0 z-10 bg-overlay/40"
          onClick={() => setMobileOpen(false)}
        />
      )}
      <div
        id="merchant-sidebar"
        hidden={!open}
        className="fixed inset-y-0 left-0 z-20"
        onClick={(event) => {
          if ((event.target as Element).closest("a")) setMobileOpen(false);
        }}
      >
        <Sidebar activeSection={current?.slug ?? ""} />
      </div>
      <div className={`min-w-0 flex-1 ${wide && open ? "md:pl-56" : ""}`}>
        <Header
          title={title}
          sidebarOpen={open}
          onToggle={() =>
            wide ? setCollapsed((value) => !value) : setMobileOpen((value) => !value)
          }
        />
        <main><AccessGuard pathname={pathname}>
          {children}
        </AccessGuard></main>
      </div>
    </div>
    </ActiveMerchantProvider>
  );
}
