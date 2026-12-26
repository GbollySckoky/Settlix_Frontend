"use client";

import Link from "next/link";
import { useState } from "react";
import Logo from "@/lib/constants/logo";
import { PublicRoutes } from "@/lib/constants/route";
import { getApiErrorMessage } from "@/lib/api";
import { useForgotPassword } from "@/lib/hook/usePasswordRecovery";

const field =
  "mt-2 block w-full rounded-lg border border-input bg-card p-3 focus:outline-primary";

export default function ForgotPasswordPage() {
  const mutation = useForgotPassword();
  const [email, setEmail] = useState("");

  return (
    <main className="grid min-h-dvh place-items-center bg-muted p-4">
      <form
        className="grid w-full max-w-md gap-5 rounded-2xl border bg-card p-7 text-sm shadow-sm"
        onSubmit={(event) => {
          event.preventDefault();
          mutation.mutate({ email: email.trim() });
        }}
      >
        <div className="flex items-center gap-2 text-xl font-bold">
          <Logo />
          Settlix
        </div>
        <div>
          <h1 className="page-title">Forgot password?</h1>
          <p className="mt-2 text-muted-foreground">
            Enter your admin email and we’ll send password reset instructions
            if an account matches.
          </p>
        </div>
        {mutation.isSuccess ? (
          <p role="status" className="rounded-lg bg-success-bg p-3 text-success">
            If an account matches that email, password reset instructions are on
            the way.
          </p>
        ) : (
          <>
            <label>
              Email address
              <input
                required
                type="email"
                name="email"
                autoComplete="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                className={field}
              />
            </label>
            {mutation.error && (
              <p role="alert" className="text-center text-destructive">
                {getApiErrorMessage(mutation.error)}
              </p>
            )}
            <button
              type="submit"
              disabled={mutation.isPending}
              className="cursor-pointer rounded-lg bg-primary p-3 font-semibold text-primary-foreground hover:bg-primary-hover disabled:opacity-60"
            >
              {mutation.isPending ? "Sending…" : "Send reset instructions"}
            </button>
          </>
        )}
        <Link
          className="text-center font-medium text-primary hover:underline"
          href={PublicRoutes.login}
        >
          Back to sign in
        </Link>
      </form>
    </main>
  );
}
