"use client";

import { useSyncExternalStore } from "react";
import { cn } from "@/lib/utils";
import type { StaffRole } from "@/lib/interface/staff-interface";

function subscribe(listener: () => void) {
  window.addEventListener("online", listener);
  window.addEventListener("offline", listener);
  return () => {
    window.removeEventListener("online", listener);
    window.removeEventListener("offline", listener);
  };
}

type HeaderProps = {
  title: string;
  sidebarOpen: boolean;
  onToggle: () => void;
  displayName?: string;
  role?: StaffRole;
};

export default function Header({
  title,
  sidebarOpen,
  onToggle,
  displayName,
  role,
}: HeaderProps) {
  const online = useSyncExternalStore(
    subscribe,
    () => navigator.onLine,
    () => null,
  );
  const name = displayName?.trim() || "Platform admin";
  const initials = name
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
          aria-controls="admin-sidebar"
          aria-expanded={sidebarOpen}
          onClick={onToggle}
          className="grid size-10 shrink-0 cursor-pointer place-items-center rounded-[9px] border border-border hover:bg-background focus-visible:outline-primary"
        >
          <svg
            aria-hidden="true"
            width="18"
            height="18"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M5 7h14M5 12h14M5 17h14" />
          </svg>
        </button>
        <span className="hidden font-medium text-muted-foreground sm:inline">Admin</span>
        <span aria-hidden="true" className="hidden text-muted-foreground sm:inline">
          /
        </span>
        <span className="truncate font-semibold">{title}</span>
      </div>
      <div className="flex shrink-0 items-center gap-2 sm:gap-5">
        <span
          role="status"
          title="Browser network status"
          className={cn(
            "flex items-center gap-2.5 rounded-[7px] px-2.5 py-1 text-xs font-medium",
            online
              ? "bg-success-bg text-success"
              : "bg-warning-bg text-warning",
          )}
        >
          <span className="size-1.25 rounded-full bg-current" />
          {online === null ? "Checking" : online ? "Online" : "Offline"}
        </span>
        <div className="flex items-center gap-2.5 font-medium">
          <span
            aria-hidden="true"
            className="grid size-9 text-caption font-semibold place-items-center rounded-full bg-secondary text-secondary-foreground"
          >
            {initials}
          </span>
          <span className="sr-only lg:not-sr-only">
            <span className="block max-w-48 truncate">{name}</span>
            {role && (
              <span className="mt-0.5 block text-[10px] text-muted-foreground">
                {role.replace(/_/g, " ")}
              </span>
            )}
          </span>
        </div>
      </div>
    </header>
  );
}
