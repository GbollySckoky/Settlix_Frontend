"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { AuthField } from "@/app/components/AuthField";
import { AuthFrame } from "@/app/components/AuthFrame";
import { authButtonClass, authLinkClass } from "@/app/components/authStyles";
import { useSignup } from "@/lib/hooks/useAuth";
import { getApiErrorMessage } from "@/lib/api";

export default function SignupPage() {
  const mutation = useSignup();
  const [error, setError] = useState("");
  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const values = new FormData(event.currentTarget);
    const passwordHash = String(values.get("passwordHash"));
    if (passwordHash !== values.get("confirmPassword")) {
      setError("Passwords do not match.");
      return;
    }
    setError("");
    mutation.mutate({
      invitationToken: String(values.get("invitationToken") || "").trim() || undefined,
      firstName: String(values.get("firstName")).trim(),
      lastName: String(values.get("lastName")).trim(),
      email: String(values.get("email")).trim(),
      passwordHash,
    });
  };

  return (
    <AuthFrame>
      <h1 className="page-title mt-4">Create your account</h1>
      <p className="mt-2 text-[15px] text-muted-foreground">Set up your merchant access to get started.</p>
      {mutation.isSuccess ? (
        <div className="mt-8 space-y-5">
          <p role="status" className="rounded-lg bg-success-bg p-3 text-sm text-success">Your account request was received. Check your email for a verification code.</p>
          <Link className={`${authButtonClass} pt-3`} href={`/auth/verify-email?email=${encodeURIComponent(String(mutation.variables?.email ?? ""))}`}>Verify your email</Link>
        </div>
      ) : (
        <form onSubmit={onSubmit} className="mt-8 space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <AuthField label="First name" name="firstName" autoComplete="given-name" />
            <AuthField label="Last name" name="lastName" autoComplete="family-name" />
          </div>
          <AuthField label="Email address" name="email" type="email" autoComplete="email" />
          <AuthField label="Password" name="passwordHash" type="password" autoComplete="new-password" minLength={8} />
          <AuthField label="Confirm password" name="confirmPassword" type="password" autoComplete="new-password" minLength={8} />
          <AuthField label="Invitation token (optional)" name="invitationToken" required={false} autoComplete="off" />
          {(error || mutation.error) && <p role="alert" className="text-sm text-destructive">{error || getApiErrorMessage(mutation.error)}</p>}
          <button disabled={mutation.isPending} className={`${authButtonClass} mt-2`} type="submit">{mutation.isPending ? "Creating account…" : "Create account"}</button>
        </form>
      )}
      <p className="mt-7 text-center text-caption text-muted-foreground">Already have an account? <Link className={authLinkClass} href="/auth/login">Sign in</Link></p>
    </AuthFrame>
  );
}
