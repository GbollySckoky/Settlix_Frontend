"use client";

import { useState, type FormEvent } from "react";
import localFont from "next/font/local";
import AuthInput from "@/app/component/Input/authInput";
import Logo from "@/lib/constants/logo";
import useLogin from "@/lib/hook/useLogin";

const geist = localFont({
  src: "../../../fonts/GeistVF.woff",
  weight: "100 900",
});

function Wordmark() {
  return (
    <div className="flex items-center gap-2.5 text-[27px] font-extrabold tracking-tight">
      <Logo />
      Settlix
    </div>
  );
}

const LoginPage = () => {
  const { mutation } = useLogin();
  const [inputValue, setInputValue] = useState({
    email: '',
    password: ""
  })

  const handleChange = (e:  React.ChangeEvent<HTMLInputElement>) => {
    const {name, value} = e.target;
    setInputValue((prev) => ({
        ...prev,
        [name]: value,
    }))
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (mutation.isPending) return;
    // const fields = new FormData(event.currentTarget);
    const data = {
        email: inputValue.email,
        password: inputValue.password
    }
    mutation.mutate(data);
  }

  return (
    <main
      className={`${geist.className} grid min-h-dvh bg-white text-(--text-primary) lg:grid-cols-[46%_1fr]`}
    >
      <div className="hidden flex-col justify-between overflow-hidden bg-(--sidebar) bg-[url('/login-layers.svg')] bg-contain bg-center bg-no-repeat p-12 text-white lg:flex">
        <Wordmark />
        <p className="text-xs text-(--sidebar-text)">
          © {new Date().getFullYear()} Settlix
        </p>
      </div>
      <section className="flex items-center justify-center px-6 py-12">
        <div className="w-full max-w-100">
          <div className="mb-14 lg:hidden">
            <Wordmark />
          </div>
          <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.13em] text-(--primary) uppercase">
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
          <h1 className="mt-4 text-[34px] leading-tight font-bold tracking-[-0.04em]">
            Welcome back
          </h1>
          <p className="mt-2 text-[15px] text-(--text-secondary)">
            Sign in to manage your Settlix platform.
          </p>
          <form method="post" onSubmit={handleSubmit} className="mt-9 space-y-5">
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
            <button
              disabled={mutation.isPending}
              type="submit"
              className="mt-7 flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-[9px] bg-(--primary) text-[15px] font-semibold text-white transition-colors hover:bg-(--sidebar-hover) focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-(--primary) disabled:cursor-wait disabled:opacity-75"
            >
              {mutation.isPending && (
                <span
                  aria-hidden="true"
                  className="size-4 animate-spin rounded-full border-2 border-white/40 border-t-white"
                />
              )}
              {mutation.isPending ? "Signing in…" : "Sign in"}
            </button>
          </form>
          <p className="mt-7 text-center text-[13px] text-(--text-secondary)">
            Need access? Contact your administrator.
          </p>
        </div>
      </section>
    </main>
  );
}

export default LoginPage