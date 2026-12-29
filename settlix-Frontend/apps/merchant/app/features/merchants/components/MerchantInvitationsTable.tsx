import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Skeleton } from "@/components/ui/skeleton";
import { getApiErrorMessage } from "@/lib/api";
import type {
  MerchantInvitation,
  MerchantInvitationsResponse,
  MerchantMemberRole,
} from "@/lib/interfaces/merchant-interface";

const roles = ["OWNER", "ADMIN", "DEVELOPER", "FINANCE", "VIEWER"] as const;
function roleLabel(role: MerchantMemberRole | number) {
  return typeof role === "number" ? (roles[role] ?? `Role ${role}`) : role;
}
function dateLabel(value?: string) {
  if (!value) return "—";
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "—" : date.toLocaleDateString();
}

export default function MerchantInvitationsTable({
  data,
  isPending,
  isFetching,
  error,
  page,
  revokingInvitationId,
  onRetry,
  onPageChange,
  onRevoke,
}: {
  data?: MerchantInvitationsResponse;
  isPending: boolean;
  isFetching: boolean;
  error: Error | null;
  page: number;
  revokingInvitationId?: string;
  onRetry: () => void;
  onPageChange: (page: number) => void;
  onRevoke: (invitation: MerchantInvitation) => void;
}) {
  const pagination = data?.pagination;
  return (
    <section className="overflow-hidden rounded-xl border border-border bg-card shadow-xs">
      <div className="border-b border-border px-4 py-4 sm:px-5">
        <h2 className="font-semibold">Pending invitations</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Invitations that have not been accepted yet.
        </p>
      </div>
      {error ? (
        <div className="px-4 py-8 text-center text-sm">
          <p role="alert" className="text-destructive">
            {getApiErrorMessage(error)}
          </p>
          <button
            type="button"
            onClick={onRetry}
            className="mt-2 cursor-pointer font-medium text-primary hover:underline"
          >
            Try again
          </button>
        </div>
      ) : (
        <Table
          className="table-fixed"
          aria-label="Pending merchant invitations"
          aria-busy={isFetching}
        >
          <TableHeader className="bg-muted">
            <TableRow>
              <TableHead className="w-[32%]">Invitee</TableHead>
              <TableHead className="w-[28%]">Email</TableHead>
              <TableHead className="w-[16%]">Role</TableHead>
              <TableHead className="w-[16%]">Expires</TableHead>
              <TableHead className="w-[8%] text-right">Action</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isPending ? (
              Array.from({ length: 3 }, (_, row) => (
                <TableRow key={row} aria-hidden="true">
                  {Array.from({ length: 5 }, (_, cell) => (
                    <TableCell key={cell}>
                      <Skeleton className="h-4 w-24 max-w-full" />
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : data?.data.length ? (
              data.data.map((invitation) => (
                <TableRow key={invitation.id}>
                  <TableCell className="font-medium">
                    {[invitation.firstName, invitation.lastName]
                      .filter(Boolean)
                      .join(" ") || "—"}
                  </TableCell>
                  <TableCell>
                    <span className="block truncate" title={invitation.email}>
                      {invitation.email}
                    </span>
                  </TableCell>
                  <TableCell>{roleLabel(invitation.role)}</TableCell>
                  <TableCell>{dateLabel(invitation.expiresAt)}</TableCell>
                  <TableCell className="text-right">
                    <button
                      type="button"
                      aria-label={`Revoke invitation for ${invitation.email}`}
                      title="Revoke invitation"
                      disabled={revokingInvitationId === invitation.id}
                      onClick={() => onRevoke(invitation)}
                      className="inline-grid size-8 cursor-pointer place-items-center rounded-md text-destructive hover:bg-destructive/10 disabled:cursor-wait disabled:opacity-50"
                    >
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 24 24"
                        className="size-4"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <circle cx="12" cy="12" r="9" />
                        <path d="m9 9 6 6m0-6-6 6" />
                      </svg>
                    </button>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={5}
                  className="py-8 text-center text-muted-foreground"
                >
                  No pending invitations.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      )}
      {pagination && !error && (
        <div className="flex items-center justify-between border-t border-border px-4 py-3 text-sm">
          <p className="text-muted-foreground">
            {pagination.total} invitations
          </p>
          <div className="flex items-center gap-3">
            <span className="text-muted-foreground">
              Page {pagination.page} of {pagination.totalPages}
            </span>
            <button
              type="button"
              disabled={page <= 1 || isFetching}
              onClick={() => onPageChange(Math.max(1, page - 1))}
              className="h-8 rounded-md border border-border px-2.5 font-medium hover:bg-muted disabled:cursor-not-allowed disabled:opacity-50"
            >
              Previous
            </button>
            <button
              type="button"
              disabled={page >= pagination.totalPages || isFetching}
              onClick={() => onPageChange(page + 1)}
              className="h-8 rounded-md border border-border px-2.5 font-medium hover:bg-muted disabled:cursor-not-allowed disabled:opacity-50"
            >
              Next
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
