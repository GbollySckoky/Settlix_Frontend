import Link from "next/link";
import { sideBarData } from "@/app/component/data";
import Logo from "@/lib/constants/logo";
import { cn } from "@/lib/utils";
import type { AdminIdentity } from "@/lib/interface/staff-interface";
import useRoleBased from "@/lib/hook/useRoleBased";
import { useEffect, useState } from "react";

type SidebarProps = {
  activeSection?: string;
  admin?: AdminIdentity;
};

export default function Sidebar({ activeSection = "", admin }: SidebarProps) {
  const identity = admin?.email ?? "Platform admin";
  const initials = admin?.email?.trim().charAt(0).toUpperCase() || "P";
  // const {activeRole, canAccess} = useRoleBased()
  console.log(admin?.role)
  // canAccess(admin?.role)
  // const [activeRole, setActiveRole] = useState<string | undefined>()
  const activeRole = admin?.role
  // const canAccess = () => {
  //     setActiveRole(admin?.role)
  // }
  console.log('12444', activeRole)
  return (
    <aside className="sticky top-0 h-dvh w-56 shrink-0 overflow-y-auto bg-sidebar px-3.75 py-6 text-primary-foreground">
      <Link
        href="/"
        className="ml-2.5 flex items-center gap-2.5 text-[26px] font-bold leading-8.5 tracking-tight"
      >
        <Logo />
        Settlix
      </Link>

      <div className="mt-7.5 flex min-w-0 items-center gap-2.5 rounded-[10px] bg-sidebar-border px-2.75 py-2.5">
        <span className="grid size-8.25 shrink-0 place-items-center rounded-[7px] bg-success-bg text-xs font-semibold text-success">
          {initials}
        </span>
        <span className="min-w-0">
          <span className="block truncate text-xs font-semibold">
            {identity}
          </span>
          <span className="mt-0.5 block text-[10px] font-medium text-sidebar-muted">
            {admin?.role.replace(/_/g, " ") ?? "Admin account"}
          </span>
        </span>
      </div>

      <nav aria-label="Admin" className="mt-7 space-y-7">
        {sideBarData.map(({ group, items }) => (
          <div key={group}>
            <h2 className="mb-2 px-3 text-[11px] font-semibold leading-4 tracking-[0.12em] text-sidebar-muted uppercase">
              {group}
            </h2>
            <ul className="space-y-1">
              {items.map(({ title, slug, href, icon, count }) => {
                const active = activeSection === slug;
                return (
                  <li key={title}>
                    <Link
                      href={href ?? (slug ? `/?section=${slug}` : "/")}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "flex h-11 items-center gap-3.25 rounded-[9px] px-3 text-sm font-medium transition-colors hover:bg-sidebar-accent hover:text-primary-foreground focus-visible:outline-2 focus-visible:outline-sidebar-ring",
                        active
                          ? "bg-primary font-semibold text-primary-foreground"
                          : "text-sidebar-foreground",
                      )}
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
                      {count !== undefined && (
                        <span className="ml-auto grid size-4.75 place-items-center rounded-md bg-sidebar-badge text-xs text-sidebar-badge-foreground">
                          {count}
                        </span>
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>
    </aside>
  );
}
