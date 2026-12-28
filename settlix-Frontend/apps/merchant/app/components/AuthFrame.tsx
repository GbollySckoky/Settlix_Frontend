import type { ReactNode } from "react";
import { MerchantLogo } from "@/app/components/MerchantLogo";

export function AuthFrame({
  children,
  eyebrow = "Merchant portal",
}: {
  children: ReactNode;
  eyebrow?: string;
}) {
  return (
    <main className="grid min-h-dvh bg-card text-foreground lg:grid-cols-[46%_1fr]">
      <div className="hidden flex-col justify-between overflow-hidden bg-sidebar bg-[url('/login-layers.svg')] bg-contain bg-center bg-no-repeat p-12 text-primary-foreground lg:flex">
        <MerchantLogo />
        <p className="text-xs text-sidebar-foreground">
          © {new Date().getFullYear()} Settlix
        </p>
      </div>
      <section className="flex items-center justify-center px-6 py-12">
        <div className="w-full max-w-100">
          <div className="mb-14 lg:hidden">
            <MerchantLogo />
          </div>
          <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.13em] text-primary uppercase">
            <svg
              aria-hidden="true"
              width="17"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinejoin="round"
            >
              <path d="M12 2 3 6v5q0 7 9 11 9-4 9-11V6zM8 12l3 3 5-6" />
            </svg>
            {eyebrow}
          </div>
          {children}
        </div>
      </section>
    </main>
  );
}
