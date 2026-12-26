"use client";

import Link from "next/link";
import { PublicRoutes } from "@/lib/constants/route";
import { useState, type FormEvent } from "react";
import AuthInput from "@/app/component/Input/authInput";
import Logo from "@/lib/constants/logo";
import useLogin from "@/lib/hook/useLogin";

function Wordmark() {
  return (
    <div className="flex items-center gap-2.5 text-[26px] font-bold tracking-tight">
      <Logo />
      Settlix
    </div>
  );
}

const LoginPage = () => {
  const { mutation } = useLogin();
  const [inputValue, setInputValue] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setInputValue((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (mutation.isPending) return;
    // const fields = new FormData(event.currentTarget);
    const data = {
      email: inputValue.email,
      password: inputValue.password,
    };
    mutation.mutate(data);
  };

  return (
    <main className="grid min-h-dvh bg-card text-foreground lg:grid-cols-[46%_1fr]">
      <div className="hidden flex-col justify-between overflow-hidden bg-sidebar bg-[url('/login-layers.svg')] bg-contain bg-center bg-no-repeat p-12 text-primary-foreground lg:flex">
        <Wordmark />
        <p className="text-xs text-sidebar-foreground">
          © {new Date().getFullYear()} Settlix
        </p>
      </div>
      <section className="flex items-center justify-center px-6 py-12">
        <div className="w-full max-w-100">
          <div className="mb-14 lg:hidden">
            <Wordmark />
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
            Admin portal
          </div>
          <h1 className="page-title mt-4">Welcome back</h1>
          <p className="mt-2 text-[15px] text-muted-foreground">
            Sign in to manage your Settlix platform.
          </p>
          <form
            method="post"
            onSubmit={handleSubmit}
            className="mt-9 space-y-5"
          >
            <AuthInput
              name="email"
              value={inputValue.email}
              onChange={handleChange}
            />
            <AuthInput
              name="password"
              value={inputValue.password}
              onChange={handleChange}
            />
            <div className="-mt-3 flex justify-end">
              <Link
                className="text-caption font-medium text-primary hover:underline"
                href={PublicRoutes.forgotPassword}
              >
                Forgot password?
              </Link>
            </div>
            <button
              disabled={mutation.isPending}
              type="submit"
              className="mt-7 flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-[9px] bg-primary text-[15px] font-semibold text-primary-foreground transition-colors hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary disabled:cursor-wait disabled:opacity-75"
            >
              {mutation.isPending && (
                <span
                  aria-hidden="true"
                  className="size-4 animate-spin rounded-full border-2 border-primary-foreground/40 border-t-primary-foreground"
                />
              )}
              {mutation.isPending ? "Signing in…" : "Sign in"}
            </button>
          </form>
          <p className="mt-7 text-center text-caption text-muted-foreground">
            Have an invitation?{" "}
            <Link
              className="font-medium text-primary hover:underline"
              href={PublicRoutes.acceptInvite}
            >
              Accept invitation
            </Link>
          </p>
        </div>
      </section>
    </main>
  );
};

export default LoginPage;
