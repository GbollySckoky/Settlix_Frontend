import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { MerchantMemberRowsSkeleton } from "@/components/ui/MerchantSkeletons";
import { getApiErrorMessage } from "@/lib/api";
import type {
  MerchantMember,
  MerchantMembersResponse,
  MerchantMemberRole,
} from "@/lib/interfaces/merchant-interface";

const roles = ["OWNER", "ADMIN", "DEVELOPER", "FINANCE", "VIEWER"] as const;

function roleLabel(role: MerchantMemberRole | number) {
  return typeof role === "number" ? (roles[role] ?? `Role ${role}`) : role;
}

function joinedDate(value?: string) {
  if (!value) return "—";
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "—" : date.toLocaleDateString();
}

export default function MerchantMembersTable({
  data,
  isPending,
  isFetching,
  error,
  page,
  updatingMemberId,
  removingMemberId,
  onRetry,
  onPageChange,
  onRoleChange,
  onRemove,
}: {
  data?: MerchantMembersResponse;
  isPending: boolean;
  isFetching: boolean;
  error: Error | null;
  page: number;
  updatingMemberId?: string;
  removingMemberId?: string;
  onRetry: () => void;
  onPageChange: (page: number) => void;
  onRoleChange: (
    memberId: string,
    role: Exclude<MerchantMemberRole, "OWNER">,
  ) => void;
  onRemove: (member: MerchantMember) => void;
}) {
  const pagination = data?.pagination;

  return (
    <section className="overflow-hidden rounded-xl border border-border bg-card shadow-xs">
      <div className="border-b border-border px-4 py-4 sm:px-5">
        <h2 className="font-semibold">Members</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          People who can access this merchant.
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
          aria-label="Merchant members"
          aria-busy={isFetching}
        >
          <TableHeader className="bg-muted">
            <TableRow>
              <TableHead className="w-[25%]">Member</TableHead>
              <TableHead className="w-[34%]">Email</TableHead>
              <TableHead className="w-[16%]">Role</TableHead>
              <TableHead className="w-[17%]">Joined</TableHead>
              <TableHead className="w-[8%] text-right">Action</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isPending ? (
              <MerchantMemberRowsSkeleton />
            ) : data?.data.length ? (
              data.data.map((member) => {
                const label =
                  [member.firstName, member.lastName]
                    .filter(Boolean)
                    .join(" ") ||
                  member.userId ||
                  "—";
                const role = roleLabel(member.role);
                const memberName = member.email ?? member.userId ?? "member";
                return (
                  <TableRow key={member.id}>
                    <TableCell className="font-medium">
                      <span className="block truncate" title={label}>
                        {label}
                      </span>
                    </TableCell>
                    <TableCell>
                      <span className="block truncate" title={member.email}>
                        {member.email || "—"}
                      </span>
                    </TableCell>
                    <TableCell>
                      {role === "OWNER" ? (
                        <span className="text-sm font-medium">Owner</span>
                      ) : (
                        <select
                          aria-label={`Role for ${memberName}`}
                          value={role}
                          disabled={updatingMemberId === member.id}
                          onChange={(event) =>
                            onRoleChange(
                              member.id,
                              event.target.value as Exclude<
                                MerchantMemberRole,
                                "OWNER"
                              >,
                            )
                          }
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
                    <TableCell className="text-right">
                      {role !== "OWNER" && (
                        <button
                          type="button"
                          aria-label={`Remove ${memberName}`}
                          title="Remove member"
                          disabled={removingMemberId === member.id}
                          onClick={() => onRemove(member)}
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
                            <path d="M3 6h18M8 6V4h8v2m3 0-1 14H6L5 6m4 4v6m6-6v6" />
                          </svg>
                        </button>
                      )}
                    </TableCell>
                  </TableRow>
                );
              })
            ) : (
              <TableRow>
                <TableCell
                  colSpan={5}
                  className="py-8 text-center text-muted-foreground"
                >
                  No members found.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      )}
      {pagination && !error && (
        <div className="flex items-center justify-between border-t border-border px-4 py-3 text-sm">
          <p className="text-muted-foreground">{pagination.total} members</p>
          <div className="flex items-center gap-3">
            <span className="text-muted-foreground">
              Page {pagination.page} of {Math.max(pagination.totalPages, 1)}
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
