"use client";

import { useSyncExternalStore } from "react";
import { cn } from "@/lib/utils";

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
};

export default function Header({
  title,
  sidebarOpen,
  onToggle,
  displayName,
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
    <header className="flex h-16.5 items-center justify-between gap-3 border-b border-(--border) bg-white px-3 text-xs text-(--text-primary) sm:px-6">
      <div className="flex min-w-0 items-center gap-2.5">
        <button
          type="button"
          aria-label="Toggle sidebar"
          aria-controls="admin-sidebar"
          aria-expanded={sidebarOpen}
          onClick={onToggle}
          className="grid h-9 w-9.5 shrink-0 cursor-pointer place-items-center rounded-[9px] border border-(--border) hover:bg-(--background) focus-visible:outline-(--primary)"
        >
          <svg
            aria-hidden="true"
            width="14"
            height="14"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M5 7h14M5 12h14M5 17h14" />
          </svg>
        </button>
        <span className="hidden font-bold sm:inline">Admin</span>
        <span aria-hidden="true" className="hidden sm:inline">
          /
        </span>
        <h1 className="truncate font-medium">{title}</h1>
      </div>
      <div className="flex shrink-0 items-center gap-3 sm:gap-8">
        <span
          role="status"
          title="Browser network status"
          className={cn(
            "flex items-center gap-2.5 rounded-[7px] px-2 py-1 font-medium",
            online
              ? "bg-(--success-bg) text-(--success)"
              : "bg-(--warning-bg) text-(--warning)",
          )}
        >
          <span className="size-1.25 rounded-full bg-current" />
          {online === null ? "Checking" : online ? "Online" : "Offline"}
        </span>
        <div className="flex items-center gap-2.5 font-bold">
          <span
            aria-hidden="true"
            className="grid size-8.25 place-items-center rounded-full bg-[#ebe7ff] text-(--primary-dark)"
          >
            {initials}
          </span>
          <span className="sr-only sm:not-sr-only">{name}</span>
        </div>
      </div>
    </header>
  );
}
