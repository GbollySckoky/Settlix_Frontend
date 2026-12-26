"use client";
import Link from "next/link";
import Logo from "@/lib/constants/logo";
import { PublicRoutes } from "@/lib/constants/route";
import { useAcceptInvite } from "@/lib/hook/useStaff";
import { getApiErrorMessage } from "@/lib/api";
import { useState } from "react";
const field =
  "mt-2 block w-full rounded-lg border border-input p-3 focus:outline-primary";
export default function AcceptInvitation() {
  const mutation = useAcceptInvite();
  const [error, setError] = useState("");
  return (
    <main className="grid min-h-dvh place-items-center bg-muted p-4">
      <form
        className="grid w-full max-w-md gap-5 rounded-2xl border bg-card p-7 text-sm shadow-sm"
        onSubmit={(e) => {
          e.preventDefault();
          const data = new FormData(e.currentTarget);
          const password = String(data.get("password"));
          if (
            new TextEncoder().encode(password).length > 72 ||
            Array.from(password).length < 12
          )
            return setError("Use at least 12 characters and at most 72 bytes.");
          if (password !== data.get("confirmation"))
            return setError("Passwords do not match.");
          setError("");
          mutation.mutate({
            token: String(data.get("token")).trim(),
            password,
          });
        }}
      >
        <div className="flex items-center gap-2 text-xl font-bold">
          <Logo />
          Settlix
        </div>
        <div>
          <h1 className="page-title">Accept invitation</h1>
          <p className="mt-2 text-muted-foreground">
            Enter the single-use token from your invitation email within 24
            hours.
          </p>
        </div>
        <label>
          Invitation token
          <input
            required
            type="password"
            autoComplete="off"
            pattern="[a-f0-9]{64}"
            title="Enter the 64-character token from your invitation"
            name="token"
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
          disabled={mutation.isPending || mutation.isSuccess}
          className="cursor-pointer rounded-lg bg-primary p-3 font-semibold text-primary-foreground hover:bg-primary-hover disabled:opacity-60"
        >
          {mutation.isPending ? "Accepting…" : "Accept invitation"}
        </button>
        <Link className="text-center text-primary" href={PublicRoutes.login}>
          Back to sign in
        </Link>
      </form>
    </main>
  );
}
