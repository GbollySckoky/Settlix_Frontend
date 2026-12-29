"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useState, type FormEvent } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  MerchantDetailsSkeleton,
  MerchantMemberRowsSkeleton,
} from "@/components/ui/MerchantSkeletons";
import { getApiErrorMessage } from "@/lib/api";
import type { MerchantMemberRole } from "@/lib/interfaces/merchant-interface";
import {
  useInviteMerchantMember,
  useMerchant,
  useMerchantMembers,
  useUpdateMerchantMemberRole,
} from "@/lib/hooks/useMerchantManagement";
import { useActiveMerchant } from "@/lib/hooks/useActiveMerchant";

const merchantRoles = ["OWNER", "ADMIN", "DEVELOPER", "FINANCE", "VIEWER"] as const;

function roleLabel(role: MerchantMemberRole | number) {
  return typeof role === "number" ? merchantRoles[role] ?? `Role ${role}` : role;
}

function joinedDate(value?: string) {
  if (!value) return "—";
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "—" : date.toLocaleDateString();
}

export default function MerchantDetailFeature() {
  const { slug } = useParams<{ slug: string }>();
  const { merchantId: activeMerchantId } = useActiveMerchant();
  const merchantId = activeMerchantId || slug;
  const merchant = useMerchant(merchantId);
  const members = useMerchantMembers(merchantId);
  const invite = useInviteMerchantMember(merchantId);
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
        <Link href="/merchants" className="text-sm font-medium text-primary hover:underline">
          ← Back to merchants
        </Link>
        <p role="alert" className="mt-5 text-destructive">
          {merchant.error ? getApiErrorMessage(merchant.error) : "Merchant not found."}
        </p>
      </div>
    );
  }

  return (
    <div className="page-layout">
      <Link href="/merchants" className="text-sm font-medium text-primary hover:underline">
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
          <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">Country</p>
          <p className="mt-1 text-sm font-semibold">{merchant.data.country || "—"}</p>
        </div>
        <div>
          <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">Website</p>
          {merchant.data.website ? (
            <a href={merchant.data.website} target="_blank" rel="noreferrer" className="mt-1 block truncate text-sm font-semibold text-primary hover:underline">
              {merchant.data.website}
            </a>
          ) : <p className="mt-1 text-sm font-semibold">—</p>}
        </div>
        <div>
          <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">Status</p>
          <p className="mt-1 text-sm font-semibold">{merchant.data.status ?? "—"}</p>
        </div>
      </section>

      <section className="overflow-hidden rounded-xl border border-border bg-card shadow-xs">
        <div className="border-b border-border px-4 py-4 sm:px-5">
          <h2 className="font-semibold">Members</h2>
          <p className="mt-1 text-sm text-muted-foreground">People who can access this merchant.</p>
        </div>
        <Table className="table-fixed">
          <TableHeader className="bg-muted">
            <TableRow>
              <TableHead className="w-[28%]">Member</TableHead>
              <TableHead className="w-[38%]">Email</TableHead>
              <TableHead className="w-[16%]">Role</TableHead>
              <TableHead className="w-[18%]">Joined</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {members.isPending && <MerchantMemberRowsSkeleton />}
            {members.error && <TableRow><TableCell colSpan={4} className="py-8 text-center text-destructive">{getApiErrorMessage(members.error)}</TableCell></TableRow>}
            {!members.isPending && !members.error && members.data?.data.length === 0 && (
              <TableRow><TableCell colSpan={4} className="py-8 text-center text-muted-foreground">No members found.</TableCell></TableRow>
            )}
            {members.data?.data.map((member) => (
              <TableRow key={member.id}>
                <TableCell className="font-medium">
                  {(() => {
                    const label =
                      [member.firstName, member.lastName].filter(Boolean).join(" ") ||
                      member.userId ||
                      "—";
                    return <span className="block truncate" title={label}>{label}</span>;
                  })()}
                </TableCell>
                <TableCell>
                  <span className="block truncate" title={member.email ?? undefined}>
                    {member.email || "—"}
                  </span>
                </TableCell>
                <TableCell>
                  {roleLabel(member.role) === "OWNER" ? (
                    <span className="text-sm font-medium">Owner</span>
                  ) : (
                    <select
                      aria-label={`Role for ${member.email ?? member.userId ?? "member"}`}
                      value={roleLabel(member.role)}
                      disabled={updateMemberRole.isPending && updateMemberRole.variables?.memberId === member.id}
                      onChange={(event) => changeRole(member.id, event.target.value)}
                      className="h-8 max-w-full rounded-md border border-input bg-background px-2 text-xs font-medium outline-none focus:border-primary focus:ring-3 focus:ring-ring/10 disabled:opacity-60"
                    >
                      <option value="ADMIN">Admin</option>
                      <option value="DEVELOPER">Developer</option>
                      <option value="FINANCE">Finance</option>
                      <option value="VIEWER">Viewer</option>
                    </select>
                  )}
                </TableCell>
                <TableCell>{joinedDate(member.createdAt)}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </section>

      {inviteOpen && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-overlay/50 p-4" onMouseDown={(event) => { if (event.target === event.currentTarget) setInviteOpen(false); }}>
          <section role="dialog" aria-modal="true" aria-labelledby="invite-member-title" className="w-full max-w-lg rounded-2xl border border-border bg-card p-6 shadow-xl">
            <h2 id="invite-member-title" className="text-xl font-semibold">Invite a member</h2>
            <p className="mt-1 text-sm text-muted-foreground">Send an invitation to join {merchant.data.businessName}.</p>
            <form onSubmit={submitInvite} className="mt-6 grid gap-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="grid gap-1.5 text-sm font-medium">First name<input required name="firstName" autoComplete="given-name" className="h-11 rounded-lg border border-input bg-card px-3 outline-none focus:border-primary focus:ring-3 focus:ring-ring/10" /></label>
                <label className="grid gap-1.5 text-sm font-medium">Last name<input required name="lastName" autoComplete="family-name" className="h-11 rounded-lg border border-input bg-card px-3 outline-none focus:border-primary focus:ring-3 focus:ring-ring/10" /></label>
              </div>
              <label className="grid gap-1.5 text-sm font-medium">Email address<input required type="email" name="email" autoComplete="email" className="h-11 rounded-lg border border-input bg-card px-3 outline-none focus:border-primary focus:ring-3 focus:ring-ring/10" /></label>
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
              {invite.error && <p role="alert" className="text-sm text-destructive">{getApiErrorMessage(invite.error)}</p>}
              <div className="mt-2 flex justify-end gap-3">
                <button type="button" onClick={() => setInviteOpen(false)} className="h-10 cursor-pointer rounded-lg border border-border px-4 text-sm font-medium hover:bg-muted">Cancel</button>
                <button type="submit" disabled={invite.isPending} className="h-10 cursor-pointer rounded-lg bg-primary px-4 text-sm font-semibold text-primary-foreground hover:bg-primary-hover disabled:cursor-wait disabled:opacity-60">{invite.isPending ? "Sending…" : "Send invitation"}</button>
              </div>
            </form>
          </section>
        </div>
      )}
    </div>
  );
}
