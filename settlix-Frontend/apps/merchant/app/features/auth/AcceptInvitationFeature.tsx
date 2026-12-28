"use client";

import Link from "next/link";
import { Suspense } from "react";
import { AuthPageSkeleton } from "@/app/components/AuthPageSkeleton";
import { useSearchParams } from "next/navigation";
import { AuthField } from "@/app/components/AuthField";
import { AuthFrame } from "@/app/components/AuthFrame";
import { authButtonClass, authLinkClass } from "@/app/components/authStyles";
import { useAcceptMerchantInvitation } from "@/lib/hooks/useMerchantManagement";
import { getApiErrorMessage } from "@/lib/api";

function AcceptInvitationForm() {
  const search = useSearchParams();
  const mutation = useAcceptMerchantInvitation();

  return (
    <AuthFrame>
      <h1 className="page-title mt-4">Accept invitation</h1>
      <p className="mt-2 text-[15px] text-muted-foreground">
        Enter the invitation token from your email to join the merchant.
      </p>
      {mutation.isSuccess ? (
        <div className="mt-8 space-y-5">
          <p role="status" className="rounded-lg bg-success-bg p-3 text-sm text-success">
            Your invitation has been accepted.
          </p>
          <Link href="/auth/login" className={`${authButtonClass} pt-3`}>
            Continue to sign in
          </Link>
        </div>
      ) : (
        <form
          className="mt-9 space-y-5"
          onSubmit={(event) => {
            event.preventDefault();
            const values = new FormData(event.currentTarget);
            mutation.mutate({ token: String(values.get("token")).trim() });
          }}
        >
          <AuthField
            label="Invitation token"
            name="token"
            autoComplete="off"
            defaultValue={search.get("token") ?? ""}
          />
          {mutation.error && (
            <p role="alert" className="text-sm text-destructive">
              {getApiErrorMessage(mutation.error)}
            </p>
          )}
          <button type="submit" disabled={mutation.isPending} className={authButtonClass}>
            {mutation.isPending ? "Accepting…" : "Accept invitation"}
          </button>
        </form>
      )}
      <p className="mt-7 text-center text-caption text-muted-foreground">
        <Link href="/auth/login" className={authLinkClass}>
          Back to sign in
        </Link>
      </p>
    </AuthFrame>
  );
}

export default function AcceptInvitationFeature() {
  return (
    <Suspense fallback={<AuthPageSkeleton />}>
      <AcceptInvitationForm />
    </Suspense>
  );
}
