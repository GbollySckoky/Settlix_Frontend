import Link from "next/link";
import { sideBarData } from "@/app/component/data";
import Logo from "@/lib/constants/logo";
import { cn } from "@/lib/utils";

export default function Sidebar({
  activeSection = "",
}: {
  activeSection?: string;
}) {
  return (
    <aside className="sticky top-0 h-dvh w-56 shrink-0 overflow-y-auto bg-sidebar px-3.75 py-6 text-primary-foreground">
      <Link
        href="/"
        className="ml-2.5 flex items-center gap-2.5 text-[26px] font-bold leading-8.5 tracking-tight"
      >
        <Logo />
        Settlix
      </Link>

      {/* <div className="mt-7.5 flex h-13.75 items-center gap-2.5 rounded-[10px] bg-sidebar-border px-2.75 text-sm font-bold leading-4">
        <span className="grid size-8.25 place-items-center rounded-[7px] bg-success-bg text-xs text-success">
          SA
        </span>
        <span>
          Platform
          <br />
          admin
        </span>
        <span className="ml-auto text-[10px] font-medium tracking-widest text-sidebar-muted">
          HQ
        </span>
      </div> */}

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
