import Link from "next/link";
import { MerchantLogo } from "@/app/components/MerchantLogo";
import { sideBarData } from "@/app/components/data";

export default function Sidebar({ activeSection }: { activeSection: string }) {
  return (
    <aside className="h-dvh w-56 shrink-0 overflow-y-auto bg-sidebar px-3.75 py-6 text-primary-foreground">
      <Link
        href="/"
        className="ml-2.5 flex items-center gap-2.5 text-[26px] font-bold leading-8.5 tracking-tight"
      >
        <MerchantLogo />
      </Link>

      <Link
        href="/merchants"
        className="mx-1 mt-7 flex items-center gap-3 rounded-2xl bg-[var(--sidebar-panel)] p-3.5 hover:bg-sidebar-accent"
      >
        <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-success-bg text-sm font-bold text-success">
          M
        </span>
        <span className="min-w-0 flex-1 truncate text-sm font-semibold text-primary-foreground">
          Merchant account
        </span>
        <span className="text-xs font-medium tracking-wider text-sidebar-muted">
          ME
        </span>
      </Link>

      <nav aria-label="Merchant" className="mt-9 space-y-8">
        {sideBarData.map(({ group, items }) => (
          <section key={group}>
            <h2 className="mb-3 px-3 text-[11px] font-semibold leading-4 tracking-[0.14em] text-sidebar-muted uppercase">
              {group}
            </h2>
            <ul className="space-y-1">
              {items.map(({ title, slug, href, icon }) => {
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
        ))}
      </nav>
    </aside>
  );
}
