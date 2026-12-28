"use client";

import { useState, useSyncExternalStore, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import Sidebar from "@/app/components/Sidebar";
import Header from "@/app/components/Header";
import { sideBarData } from "@/app/components/data";
import { ActiveMerchantProvider } from "@/lib/hooks/useActiveMerchant";

const desktop = "(min-width: 768px)";

function subscribe(listener: () => void) {
  const media = window.matchMedia(desktop);
  media.addEventListener("change", listener);
  return () => media.removeEventListener("change", listener);
}

const sidebarItems = sideBarData.flatMap(({ items }) => items);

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
        <main>{children}</main>
      </div>
    </div>
    </ActiveMerchantProvider>
  );
}
