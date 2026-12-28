"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { AuthField } from "@/app/components/AuthField";
import { AuthFrame } from "@/app/components/AuthFrame";
import { authButtonClass, authLinkClass } from "@/app/components/authStyles";
import { useResendVerification } from "@/lib/hooks/useAuth";
import { getApiErrorMessage } from "@/lib/api";

export default function ResendVerificationPage() {
  const mutation = useResendVerification();
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const values = new FormData(event.currentTarget);
    setEmail(String(values.get("email")).trim());
    setError("");
    mutation.mutate({
      email: String(values.get("email")).trim(),
      passwordHash: String(values.get("passwordHash")),
    });
  };

  return (
    <AuthFrame>
      <h1 className="page-title mt-4">Resend verification</h1>
      <p className="mt-2 text-[15px] text-muted-foreground">Enter the account email and password to request a new verification code.</p>
      {mutation.isSuccess ? (
        <div className="mt-8 space-y-5">
          <p role="status" className="rounded-lg bg-success-bg p-3 text-sm text-success">If the account can be verified, a new code has been sent.</p>
          <Link className={authLinkClass} href={`/auth/verify-email?email=${encodeURIComponent(email)}`}>Continue to email verification</Link>
        </div>
      ) : (
        <form onSubmit={onSubmit} className="mt-9 space-y-5">
          <AuthField label="Email address" name="email" type="email" autoComplete="email" />
          <AuthField label="Password" name="passwordHash" type="password" autoComplete="current-password" />
          {(error || mutation.error) && <p role="alert" className="text-sm text-destructive">{error || getApiErrorMessage(mutation.error)}</p>}
          <button disabled={mutation.isPending} className={authButtonClass} type="submit">{mutation.isPending ? "Sending…" : "Send verification code"}</button>
        </form>
      )}
      <p className="mt-7 text-center text-caption text-muted-foreground"><Link className={authLinkClass} href="/auth/login">Back to sign in</Link></p>
    </AuthFrame>
  );
}
