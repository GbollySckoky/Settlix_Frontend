"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { AuthField } from "@/app/components/AuthField";
import { AuthFrame } from "@/app/components/AuthFrame";
import { authButtonClass, authLinkClass } from "@/app/components/authStyles";
import { useForgotPassword } from "@/lib/hooks/useAuth";
import { getApiErrorMessage } from "@/lib/api";

export default function ForgotPasswordPage() {
  const mutation = useForgotPassword();
  const [error, setError] = useState("");
  return (
    <AuthFrame>
      <h1 className="page-title mt-4">Forgot password?</h1>
      <p className="mt-2 text-[15px] text-muted-foreground">Enter your merchant email and we’ll send reset instructions if an account matches.</p>
      {mutation.isSuccess ? (
        <p role="status" className="mt-8 rounded-lg bg-success-bg p-3 text-sm text-success">If an account matches that email, password reset instructions are on the way.</p>
      ) : (
        <form onSubmit={(event: FormEvent<HTMLFormElement>) => {
          event.preventDefault();
          const values = new FormData(event.currentTarget);
          setError("");
          mutation.mutate({ email: String(values.get("email")).trim() });
        }} className="mt-9 space-y-5">
          <AuthField label="Email address" name="email" type="email" autoComplete="email" />
          {(error || mutation.error) && <p role="alert" className="text-sm text-destructive">{error || getApiErrorMessage(mutation.error)}</p>}
          <button disabled={mutation.isPending} className={authButtonClass} type="submit">{mutation.isPending ? "Sending…" : "Send reset instructions"}</button>
        </form>
      )}
      <p className="mt-7 text-center text-caption text-muted-foreground"><Link className={authLinkClass} href="/auth/login">Back to sign in</Link></p>
    </AuthFrame>
  );
}
