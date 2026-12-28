"use client";

import { Suspense } from "react";
import { AuthPageSkeleton } from "@/app/components/AuthPageSkeleton";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { AuthField } from "@/app/components/AuthField";
import { AuthFrame } from "@/app/components/AuthFrame";
import { authButtonClass, authLinkClass } from "@/app/components/authStyles";
import { useVerifyEmail } from "@/lib/hooks/useAuth";
import { getApiErrorMessage } from "@/lib/api";

function VerifyEmailForm() {
  const search = useSearchParams();
  const mutation = useVerifyEmail();
  return (
    <AuthFrame>
      <h1 className="page-title mt-4">Verify your email</h1>
      <p className="mt-2 text-[15px] text-muted-foreground">Enter the verification code sent to your email address.</p>
      {mutation.isSuccess ? (
        <div className="mt-8 space-y-5">
          <p role="status" className="rounded-lg bg-success-bg p-3 text-sm text-success">Your email has been verified.</p>
          <Link className={`${authButtonClass} pt-3`} href="/auth/login">Continue to sign in</Link>
        </div>
      ) : (
        <form onSubmit={(event) => {
          event.preventDefault();
          const values = new FormData(event.currentTarget);
          mutation.mutate({ email: String(values.get("email")).trim(), code: String(values.get("code")).trim() });
        }} className="mt-9 space-y-5">
          <AuthField label="Email address" name="email" type="email" autoComplete="email" defaultValue={search.get("email") ?? ""} />
          <AuthField label="Verification code" name="code" autoComplete="one-time-code" inputMode="numeric" maxLength={6} />
          {mutation.error && <p role="alert" className="text-sm text-destructive">{getApiErrorMessage(mutation.error)}</p>}
          <button disabled={mutation.isPending} className={authButtonClass} type="submit">{mutation.isPending ? "Verifying…" : "Verify email"}</button>
        </form>
      )}
      <p className="mt-7 text-center text-caption text-muted-foreground">Need a new code? <Link className={authLinkClass} href="/auth/resend-verification">Resend verification</Link></p>
    </AuthFrame>
  );
}

export default function VerifyEmailPage() {
  return <Suspense fallback={<AuthPageSkeleton />}><VerifyEmailForm /></Suspense>;
}
