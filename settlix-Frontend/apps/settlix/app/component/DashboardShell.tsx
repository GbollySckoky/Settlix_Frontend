"use client";

import { useState, useSyncExternalStore, type ReactNode } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import Link from "next/link";
import Sidebar from "@/app/component/Sidebar";
import { sideBarData } from "@/app/component/data";
import Header from "@/app/component/Header";
import { useAdminIdentity } from "@/lib/hook/useStaff";
import { getApiErrorMessage } from "@/lib/api";
import { hasPermission, permissionForPath } from "@/lib/constants/permissions";
import { PrivateRoutes } from "@/lib/constants/route";

const desktop = "(min-width: 768px)";

function subscribe(listener: () => void) {
  const media = window.matchMedia(desktop);
  media.addEventListener("change", listener);
  return () => media.removeEventListener("change", listener);
}

const items = sideBarData.flatMap(({ items }) => items);

export default function DashboardShell({ children }: { children: ReactNode }) {
  const identity = useAdminIdentity();
  const admin = identity.data;
  const pathname = usePathname();
  const params = useSearchParams();
  const section =
    pathname === "/users/members" || pathname.startsWith("/users/members/")
      ? "members"
      : pathname === "/"
        ? params.get("section")
        : pathname.split("/")[1];
  const requiredPermission = permissionForPath(pathname);
  const current = items.find(({ slug }) => slug === section);
  const wide = useSyncExternalStore(
    subscribe,
    () => window.matchMedia(desktop).matches,
    () => false,
  );
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const open = wide ? !collapsed : mobileOpen;
  let content = children;
  if (identity.isPending) {
    content = (
      <div className="page-layout" role="status">
        Checking your access…
      </div>
    );
  } else if (identity.error || !admin) {
    content = (
      <div className="page-layout flex flex-col items-center justify-center gap-3 text-center">
        <p role="alert">{getApiErrorMessage(identity.error)}</p>
        <button
          type="button"
          className="cursor-pointer font-medium text-primary hover:underline"
          onClick={() => void identity.refetch()}
        >
          Retry
        </button>
      </div>
    );
  } else if (
    requiredPermission &&
    !hasPermission(admin.role, requiredPermission)
  ) {
    content = (
      <div className="page-layout flex flex-col items-center justify-center gap-3 text-center">
        <h1 className="page-title">Access denied</h1>
        <p className="text-sm text-muted-foreground">
          Your role does not have access to this page.
        </p>
        <Link
          href={PrivateRoutes.payments}
          className="font-medium text-primary hover:underline"
        >
          Go to payments
        </Link>
      </div>
    );
  }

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
        className="fixed inset-y-0 left-0 z-20"
        onClick={(event) => {
          if ((event.target as Element).closest("a")) setMobileOpen(false);
        }}
      >
        <Sidebar activeSection={current?.slug ?? ""} admin={admin}/>
      </div>
      <div className={`min-w-0 flex-1 ${wide && open ? "md:pl-56" : ""}`}>
        <Header
          title={current?.title ?? "Overview"}
          sidebarOpen={open}
          displayName={admin?.email}
          role={admin?.role}
          onToggle={() =>
            wide ? setCollapsed(!collapsed) : setMobileOpen(!mobileOpen)
          }
        />
        <main>{content}</main>
      </div>
    </div>
  );
}
