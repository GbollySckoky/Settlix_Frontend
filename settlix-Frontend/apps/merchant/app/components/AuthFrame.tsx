"use client";

import { useState, type ReactNode } from "react";

export function MerchantLogo() {
  return (
    <div className="flex items-center gap-2.5 text-[26px] font-bold tracking-tight">
      <svg
        aria-hidden="true"
        width="32"
        height="34"
        viewBox="0 0 32 34"
        fill="none"
      >
        <path fill="var(--primary-light)" d="M9 2H32L25 12H2Z" />
        <path fill="var(--primary-hover)" d="M2 14H25L30 21H7Z" />
        <path fill="var(--primary-light)" d="M7 23H30L23 33H0Z" />
      </svg>
      Settlix
    </div>
  );
}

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

export function AuthField({
  label,
  name,
  type = "text",
  autoComplete,
  required = true,
  minLength,
  maxLength,
  defaultValue,
  inputMode,
  placeholder,
}: {
  label: string;
  name: string;
  type?: string;
  autoComplete?: string;
  required?: boolean;
  minLength?: number;
  maxLength?: number;
  defaultValue?: string;
  inputMode?: "text" | "numeric" | "email" | "tel" | "url" | "search" | "decimal";
  placeholder?: string;
}) {
  const [visible, setVisible] = useState(false);
  const isPassword = type === "password";
  const isEmail = type === "email";

  return (
    <label className="block text-sm font-semibold" htmlFor={name}>
      {label}
      <div className="mt-2 flex h-12 items-center rounded-[9px] border border-input bg-card px-3.5 text-muted-foreground shadow-xs focus-within:border-primary focus-within:ring-3 focus-within:ring-ring/10">
        {(isEmail || isPassword) && (
          <svg
            aria-hidden="true"
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinejoin="round"
          >
            {isPassword ? (
              <>
                <rect x="4" y="10" width="16" height="11" rx="2" />
                <path d="M7 10V7a5 5 0 0 1 10 0v3M12 14v3" />
              </>
            ) : (
              <>
                <rect x="2" y="4" width="20" height="16" rx="3" />
                <path d="m3 6 9 7 9-7" />
              </>
            )}
          </svg>
        )}
        <input
          className="h-full min-w-0 flex-1 px-3 text-base font-normal text-foreground outline-none placeholder:text-placeholder sm:text-sm"
          id={name}
          name={name}
          type={isPassword && visible ? "text" : type}
          autoComplete={autoComplete}
          required={required}
          minLength={minLength}
          maxLength={maxLength}
          inputMode={inputMode}
          defaultValue={defaultValue}
          placeholder={placeholder ?? (isPassword ? "Enter your password" : isEmail ? "Enter your email address" : undefined)}
        />
        {isPassword && (
          <button
            type="button"
            aria-label={visible ? "Hide password" : "Show password"}
            onClick={() => setVisible((current) => !current)}
            className="-mr-2 grid size-9 cursor-pointer place-items-center rounded-md hover:text-primary"
          >
            <svg
              aria-hidden="true"
              width="19"
              height="19"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
            >
              <path d="M2 12Q12 -3 22 12Q12 27 2 12Z" />
              <circle cx="12" cy="12" r="3" />
              {visible && <path d="M3 3l18 18" />}
            </svg>
          </button>
        )}
      </div>
    </label>
  );
}

export const authButtonClass =
  "flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-[9px] bg-primary text-[15px] font-semibold text-primary-foreground transition-colors hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary disabled:cursor-wait disabled:opacity-75";

export const authLinkClass = "font-medium text-primary hover:underline";
