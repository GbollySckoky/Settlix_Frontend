"use client";

import Link from "next/link";
import type { FormEvent } from "react";
import { AuthField } from "@/app/components/AuthField";
import { AuthFrame } from "@/app/components/AuthFrame";
import { authButtonClass, authLinkClass } from "@/app/components/authStyles";
import { useLogin } from "@/lib/hooks/useAuth";

export default function LoginPage() {
  const { mutation } = useLogin();
  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const values = new FormData(event.currentTarget);
    mutation.mutate({
      email: String(values.get("email")).trim(),
      passwordHash: String(values.get("passwordHash")),
    });
  };

  return (
    <AuthFrame>
      <h1 className="page-title mt-4">Welcome back</h1>
      <p className="mt-2 text-[15px] text-muted-foreground">
        Sign in to manage your Settlix merchant account.
      </p>
      <form onSubmit={onSubmit} className="mt-9 space-y-5">
        <AuthField label="Email address" name="email" type="email" autoComplete="username" />
        <AuthField label="Password" name="passwordHash" type="password" autoComplete="current-password" />
        <div className="-mt-3 flex justify-end">
          <Link className={`text-caption ${authLinkClass}`} href="/auth/forgot-password">Forgot password?</Link>
        </div>
        <button disabled={mutation.isPending} className={authButtonClass} type="submit">
          {mutation.isPending ? "Signing in…" : "Sign in"}
        </button>
      </form>
      <p className="mt-7 text-center text-caption text-muted-foreground">
        New to Settlix? <Link className={authLinkClass} href="/auth/signup">Create an account</Link>
      </p>
      <p className="mt-3 text-center text-caption text-muted-foreground">
        Need another verification email? <Link className={authLinkClass} href="/auth/resend-verification">Resend verification</Link>
      </p>
    </AuthFrame>
  );
}
