"use client";

import { Suspense, useState, type FormEvent } from "react";
import { AuthPageSkeleton } from "@/app/components/AuthPageSkeleton";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { AuthField } from "@/app/components/AuthField";
import { AuthFrame } from "@/app/components/AuthFrame";
import { authButtonClass, authLinkClass } from "@/app/components/authStyles";
import { useResetPassword } from "@/lib/hooks/useAuth";
import { getApiErrorMessage } from "@/lib/api";

function ResetPasswordForm() {
  const search = useSearchParams();
  const mutation = useResetPassword();
  const [error, setError] = useState("");
  return (
    <AuthFrame>
      <h1 className="page-title mt-4">Choose a new password</h1>
      <p className="mt-2 text-[15px] text-muted-foreground">Use the reset token from your email to update your merchant password.</p>
      {mutation.isSuccess ? (
        <div className="mt-8 space-y-5">
          <p role="status" className="rounded-lg bg-success-bg p-3 text-sm text-success">Your password has been updated.</p>
          <Link className={`${authButtonClass} pt-3`} href="/auth/login">Back to sign in</Link>
        </div>
      ) : (
        <form onSubmit={(event: FormEvent<HTMLFormElement>) => {
          event.preventDefault();
          const values = new FormData(event.currentTarget);
          const password = String(values.get("password"));
          if (password !== values.get("confirmation")) {
            setError("Passwords do not match.");
            return;
          }
          setError("");
          mutation.mutate({ token: String(values.get("token")).trim(), password });
        }} className="mt-9 space-y-5">
          <AuthField label="Reset token" name="token" autoComplete="off" defaultValue={search.get("token") ?? ""} />
          <AuthField label="New password" name="password" type="password" autoComplete="new-password" minLength={8} />
          <AuthField label="Confirm new password" name="confirmation" type="password" autoComplete="new-password" minLength={8} />
          {(error || mutation.error) && <p role="alert" className="text-sm text-destructive">{error || getApiErrorMessage(mutation.error)}</p>}
          <button disabled={mutation.isPending} className={authButtonClass} type="submit">{mutation.isPending ? "Resetting…" : "Reset password"}</button>
        </form>
      )}
      {!mutation.isSuccess && <p className="mt-7 text-center text-caption text-muted-foreground"><Link className={authLinkClass} href="/auth/login">Back to sign in</Link></p>}
    </AuthFrame>
  );
}

export default function ResetPasswordPage() {
  return <Suspense fallback={<AuthPageSkeleton />}><ResetPasswordForm /></Suspense>;
}
