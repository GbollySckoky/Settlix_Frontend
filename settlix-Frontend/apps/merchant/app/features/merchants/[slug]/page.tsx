"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useState, type FormEvent } from "react";
import { MerchantDetailsSkeleton } from "@/components/ui/MerchantSkeletons";
import { getApiErrorMessage } from "@/lib/api";
import type { MerchantMemberRole } from "@/lib/interfaces/merchant-interface";
import MerchantMembersTable from "../components/MerchantMembersTable";
import MerchantInvitationsTable from "../components/MerchantInvitationsTable";
import {
  useInviteMerchantMember,
  useMerchant,
  useMerchantInvitations,
  useMerchantMembers,
  useRemoveMerchantMember,
  useRevokeMerchantInvitation,
  useUpdateMerchantMemberRole,
} from "@/lib/hooks/useMerchantManagement";
import { useActiveMerchant } from "@/lib/hooks/useActiveMerchant";

export default function MerchantDetailFeature() {
  const { slug } = useParams<{ slug: string }>();
  const { merchantId: activeMerchantId } = useActiveMerchant();
  const merchantId = activeMerchantId || slug;
  const [membersPage, setMembersPage] = useState(1);
  const [invitationsPage, setInvitationsPage] = useState(1);
  const merchant = useMerchant(merchantId);
  const members = useMerchantMembers(merchantId, membersPage);
  const invitations = useMerchantInvitations(merchantId, invitationsPage);
  const invite = useInviteMerchantMember(merchantId);
  const revokeInvitation = useRevokeMerchantInvitation(merchantId);
  const removeMember = useRemoveMerchantMember(merchantId);
  const updateMemberRole = useUpdateMerchantMemberRole(merchantId);
  const [inviteOpen, setInviteOpen] = useState(false);

  function submitInvite(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const values = new FormData(event.currentTarget);
    invite.mutate(
      {
        email: String(values.get("email")).trim(),
        firstName: String(values.get("firstName")).trim(),
        lastName: String(values.get("lastName")).trim(),
        role: String(values.get("role")).trim() as MerchantMemberRole,
      },
      { onSuccess: () => setInviteOpen(false) },
    );
  }

  function changeRole(memberId: string, role: string) {
    updateMemberRole.mutate({
      memberId,
      role: role as Exclude<MerchantMemberRole, "OWNER">,
    });
  }

  if (merchant.isPending) {
    return <MerchantDetailsSkeleton />;
  }
  if (merchant.error || !merchant.data) {
    return (
      <div className="page-layout">
        <Link
          href="/merchants"
          className="text-sm font-medium text-primary hover:underline"
        >
          ← Back to merchants
        </Link>
        <p role="alert" className="mt-5 text-destructive">
          {merchant.error
            ? getApiErrorMessage(merchant.error)
            : "Merchant not found."}
        </p>
      </div>
    );
  }

  return (
    <div className="page-layout">
      <Link
        href="/merchants"
        className="text-sm font-medium text-primary hover:underline"
      >
        ← Back to merchants
      </Link>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="page-title">{merchant.data.businessName}</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Merchant ID: <span className="font-mono">{merchant.data.id}</span>
          </p>
        </div>
        <button
          type="button"
          onClick={() => setInviteOpen(true)}
          className="h-10 cursor-pointer rounded-lg bg-primary px-4 text-sm font-semibold text-primary-foreground hover:bg-primary-hover"
        >
          Invite member
        </button>
      </div>

      <section className="grid gap-4 rounded-xl border border-border bg-card p-5 shadow-xs sm:grid-cols-3">
        <div>
          <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
            Country
          </p>
          <p className="mt-1 text-sm font-semibold">
            {merchant.data.country || "—"}
          </p>
        </div>
        <div>
          <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
            Website
          </p>
          {merchant.data.website ? (
            <a
              href={merchant.data.website}
              target="_blank"
              rel="noreferrer"
              className="mt-1 block truncate text-sm font-semibold text-primary hover:underline"
            >
              {merchant.data.website}
            </a>
          ) : (
            <p className="mt-1 text-sm font-semibold">—</p>
          )}
        </div>
        <div>
          <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
            Status
          </p>
          <p className="mt-1 text-sm font-semibold">
            {merchant.data.status ?? "—"}
          </p>
        </div>
      </section>

      <MerchantMembersTable
        data={members.data}
        isPending={members.isPending}
        isFetching={members.isFetching}
        error={members.error}
        page={membersPage}
        updatingMemberId={
          updateMemberRole.isPending
            ? updateMemberRole.variables?.memberId
            : undefined
        }
        removingMemberId={
          removeMember.isPending ? removeMember.variables : undefined
        }
        onRetry={() => void members.refetch()}
        onPageChange={setMembersPage}
        onRoleChange={changeRole}
        onRemove={(member) => {
          const label = member.email ?? member.userId ?? "this member";
          if (window.confirm(`Remove ${label} from this merchant?`))
            removeMember.mutate(member.id);
        }}
      />

      <MerchantInvitationsTable
        data={invitations.data}
        isPending={invitations.isPending}
        isFetching={invitations.isFetching}
        error={invitations.error}
        page={invitationsPage}
        revokingInvitationId={
          revokeInvitation.isPending ? revokeInvitation.variables : undefined
        }
        onRetry={() => void invitations.refetch()}
        onPageChange={setInvitationsPage}
        onRevoke={(invitation) => {
          if (
            window.confirm(
              `Revoke the pending invitation for ${invitation.email}?`,
            )
          )
            revokeInvitation.mutate(invitation.id);
        }}
      />

      {inviteOpen && (
        <div
          className="fixed inset-0 z-50 grid place-items-center bg-overlay/50 p-4"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setInviteOpen(false);
          }}
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="invite-member-title"
            className="w-full max-w-lg rounded-2xl border border-border bg-card p-6 shadow-xl"
          >
            <h2 id="invite-member-title" className="text-xl font-semibold">
              Invite a member
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Send an invitation to join {merchant.data.businessName}.
            </p>
            <form onSubmit={submitInvite} className="mt-6 grid gap-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="grid gap-1.5 text-sm font-medium">
                  First name
                  <input
                    required
                    name="firstName"
                    autoComplete="given-name"
                    className="h-11 rounded-lg border border-input bg-card px-3 outline-none focus:border-primary focus:ring-3 focus:ring-ring/10"
                  />
                </label>
                <label className="grid gap-1.5 text-sm font-medium">
                  Last name
                  <input
                    required
                    name="lastName"
                    autoComplete="family-name"
                    className="h-11 rounded-lg border border-input bg-card px-3 outline-none focus:border-primary focus:ring-3 focus:ring-ring/10"
                  />
                </label>
              </div>
              <label className="grid gap-1.5 text-sm font-medium">
                Email address
                <input
                  required
                  type="email"
                  name="email"
                  autoComplete="email"
                  className="h-11 rounded-lg border border-input bg-card px-3 outline-none focus:border-primary focus:ring-3 focus:ring-ring/10"
                />
              </label>
              <label className="grid gap-1.5 text-sm font-medium">
                Role
                <select
                  required
                  name="role"
                  defaultValue="VIEWER"
                  className="h-11 rounded-lg border border-input bg-card px-3 outline-none focus:border-primary focus:ring-3 focus:ring-ring/10"
                >
                  <option value="OWNER">Owner</option>
                  <option value="ADMIN">Admin</option>
                  <option value="DEVELOPER">Developer</option>
                  <option value="FINANCE">Finance</option>
                  <option value="VIEWER">Viewer</option>
                </select>
              </label>
              {invite.error && (
                <p role="alert" className="text-sm text-destructive">
                  {getApiErrorMessage(invite.error)}
                </p>
              )}
              <div className="mt-2 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setInviteOpen(false)}
                  className="h-10 cursor-pointer rounded-lg border border-border px-4 text-sm font-medium hover:bg-muted"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={invite.isPending}
                  className="h-10 cursor-pointer rounded-lg bg-primary px-4 text-sm font-semibold text-primary-foreground hover:bg-primary-hover disabled:cursor-wait disabled:opacity-60"
                >
                  {invite.isPending ? "Sending…" : "Send invitation"}
                </button>
              </div>
            </form>
          </section>
        </div>
      )}
    </div>
  );
}
