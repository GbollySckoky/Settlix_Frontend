"use client";

import { useState, useSyncExternalStore, type ReactNode } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import Sidebar from "@/app/component/Sidebar";
import { sideBarData } from "@/app/component/data";
import Header from "@/app/component/Header";
import { useAdminIdentity } from "@/lib/hook/useStaff";

const desktop = "(min-width: 768px)";

function subscribe(listener: () => void) {
  const media = window.matchMedia(desktop);
  media.addEventListener("change", listener);
  return () => media.removeEventListener("change", listener);
}

const items = sideBarData.flatMap(({ items }) => items);

export default function DashboardShell({ children }: { children: ReactNode }) {
  const { data: admin } = useAdminIdentity();
  const pathname = usePathname();
  const params = useSearchParams();
  const section =
    pathname === "/" ? params.get("section") : pathname.split("/")[1];
  const current = items.find(({ slug }) => slug === section);
  const wide = useSyncExternalStore(
    subscribe,
    () => window.matchMedia(desktop).matches,
    () => false,
  );
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const open = wide ? !collapsed : mobileOpen;

  return (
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
        id="admin-sidebar"
        hidden={!open}
        className="fixed inset-y-0 left-0 z-20 md:static"
        onClick={(event) => {
          if ((event.target as Element).closest("a")) setMobileOpen(false);
        }}
      >
        <Sidebar activeSection={current?.slug ?? ""} admin={admin}/>
      </div>
      <div className="min-w-0 flex-1">
        <Header
          title={current?.title ?? "Overview"}
          sidebarOpen={open}
          displayName={admin?.email}
          role={admin?.role}
          onToggle={() =>
            wide ? setCollapsed(!collapsed) : setMobileOpen(!mobileOpen)
          }
        />
        <main>{children}</main>
      </div>
    </div>
  );
}
