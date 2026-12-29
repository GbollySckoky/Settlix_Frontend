"use client";

import { useSyncExternalStore } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import { useActiveMerchant } from "@/lib/hooks/useActiveMerchant";
import { useMerchantMe } from "@/lib/hooks/useMerchantManagement";
import type { MerchantMemberRole } from "@/lib/interfaces/merchant-interface";

const roleNames: MerchantMemberRole[] = ["OWNER", "ADMIN", "DEVELOPER", "FINANCE", "VIEWER"];

function formatRole(role: MerchantMemberRole | number) {
  return typeof role === "number" ? roleNames[role] ?? `Role ${role}` : role;
}

function subscribe(listener: () => void) {
  window.addEventListener("online", listener);
  window.addEventListener("offline", listener);
  return () => {
    window.removeEventListener("online", listener);
    window.removeEventListener("offline", listener);
  };
}

export default function Header({
  title,
  sidebarOpen,
  onToggle,
  displayName = "Merchant account",
}: {
  title: string;
  sidebarOpen: boolean;
  onToggle: () => void;
  displayName?: string;
}) {
  const { merchantId } = useActiveMerchant();
  const membership = useMerchantMe(merchantId);
  const online = useSyncExternalStore(
    subscribe,
    () => navigator.onLine,
    () => null,
  );
  const initials = displayName
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase();

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-3 border-b border-border bg-card px-4 text-sm text-foreground sm:px-6 xl:px-9">
      <div className="flex min-w-0 items-center gap-2.5">
        <button
          type="button"
          aria-label="Toggle sidebar"
          aria-controls="merchant-sidebar"
          aria-expanded={sidebarOpen}
          onClick={onToggle}
          className="grid size-10 shrink-0 cursor-pointer place-items-center rounded-[9px] border border-border hover:bg-background focus-visible:outline-primary"
        >
          <svg
            aria-hidden="true"
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M5 7h14M5 12h14M5 17h14" />
          </svg>
        </button>
        <span className="hidden font-medium text-muted-foreground sm:inline">
          Merchant
        </span>
        <span aria-hidden="true" className="hidden text-muted-foreground sm:inline">
          /
        </span>
        <span className="truncate font-semibold">{title}</span>
      </div>
      <div className="flex shrink-0 items-center gap-2 sm:gap-5">
        <span
          role="status"
          title="Browser network status"
          className={`flex items-center gap-2.5 rounded-[7px] px-2.5 py-1 text-xs font-medium ${
            online ? "bg-success-bg text-success" : "bg-warning-bg text-warning"
          }`}
        >
          <span className="size-1.25 rounded-full bg-current" />
          {online === null ? "Checking" : online ? "Online" : "Offline"}
        </span>
        <div className="flex items-center gap-2.5 font-medium">
          <span
            aria-hidden="true"
            className="grid size-9 place-items-center rounded-full bg-secondary text-caption font-semibold text-secondary-foreground"
          >
            {initials || "M"}
          </span>
          <span className="min-w-0 text-right">
            <span className="hidden max-w-48 truncate lg:block">{displayName}</span>
            {merchantId ? (
              membership.isPending ? (
                <Skeleton className="mt-1 h-3 w-16" />
              ) : membership.data ? (
                <span className="mt-0.5 block text-[10px] text-muted-foreground">
                  {formatRole(membership.data.role)}
                </span>
              ) : (
                <span className="mt-0.5 block text-[10px] text-muted-foreground">
                  Role unavailable
                </span>
              )
            ) : (
              <span className="mt-0.5 block text-[10px] text-muted-foreground">
                Select merchant
              </span>
            )}
          </span>
        </div>
      </div>
    </header>
  );
}
