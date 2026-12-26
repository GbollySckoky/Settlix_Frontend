"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Skeleton } from "@/components/ui/skeleton";
import Logo from "@/lib/constants/logo";
import { PublicRoutes } from "@/lib/constants/route";
import { getApiErrorMessage } from "@/lib/api";
import { useResetPassword } from "@/lib/hook/usePasswordRecovery";

const field =
  "mt-2 block w-full rounded-lg border border-input bg-card p-3 focus:outline-primary";

function ResetPasswordForm() {
  const search = useSearchParams();
  const mutation = useResetPassword();
  const [error, setError] = useState("");

  return (
    <form
      className="grid w-full max-w-md gap-5 rounded-2xl border bg-card p-7 text-sm shadow-sm"
      onSubmit={(event) => {
        event.preventDefault();
        const values = new FormData(event.currentTarget);
        const token = String(values.get("token")).trim();
        const password = String(values.get("password"));
        if (
          new TextEncoder().encode(password).length > 72 ||
          Array.from(password).length < 12
        ) {
          setError("Use at least 12 characters and at most 72 bytes.");
          return;
        }
        if (password !== values.get("confirmation")) {
          setError("Passwords do not match.");
          return;
        }
        setError("");
        mutation.mutate({ token, password });
      }}
    >
      <div className="flex items-center gap-2 text-xl font-bold">
        <Logo />
        Settlix
      </div>
      <div>
        <h1 className="page-title">
          {mutation.isSuccess ? "Password reset" : "Choose a new password"}
        </h1>
        <p className="mt-2 text-muted-foreground">
          {mutation.isSuccess
            ? "Your password has been updated. Sign in with your new password."
            : "Use the reset token from your email to set a new admin password."}
        </p>
      </div>
      {mutation.isSuccess ? (
        <Link
          className="rounded-lg bg-primary p-3 text-center font-semibold text-primary-foreground hover:bg-primary-hover"
          href={PublicRoutes.login}
        >
          Back to sign in
        </Link>
      ) : (
        <>
          <label>
            Reset token
            <input
              required
              name="token"
              autoComplete="off"
              defaultValue={search.get("token") ?? ""}
              className={field}
            />
          </label>
          <label>
            New password
            <input
              required
              minLength={12}
              name="password"
              type="password"
              autoComplete="new-password"
              className={field}
            />
            <span className="text-caption text-muted-foreground">
              At least 12 characters
            </span>
          </label>
          <label>
            Confirm password
            <input
              required
              name="confirmation"
              type="password"
              autoComplete="new-password"
              className={field}
            />
          </label>
          {(error || mutation.error) && (
            <p role="alert" className="text-center text-destructive">
              {error || getApiErrorMessage(mutation.error)}
            </p>
          )}
          <button
            type="submit"
            disabled={mutation.isPending}
            className="cursor-pointer rounded-lg bg-primary p-3 font-semibold text-primary-foreground hover:bg-primary-hover disabled:opacity-60"
          >
            {mutation.isPending ? "Resetting…" : "Reset password"}
          </button>
        </>
      )}
      {!mutation.isSuccess && (
        <Link
          className="text-center font-medium text-primary hover:underline"
          href={PublicRoutes.login}
        >
          Back to sign in
        </Link>
      )}
    </form>
  );
}

export default function ResetPasswordPage() {
  return (
    <main className="grid min-h-dvh place-items-center bg-muted p-4">
      <Suspense fallback={<Skeleton className="h-96 w-full max-w-md" />}>
        <ResetPasswordForm />
      </Suspense>
    </main>
  );
}
