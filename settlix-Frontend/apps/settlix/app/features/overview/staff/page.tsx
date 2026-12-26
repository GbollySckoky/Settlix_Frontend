"use client";
import { useState } from "react";
import { UserPlus } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { Card } from "@/components/ui/card";
import {
  useAdminIdentity,
  useStaff,
  useInvitations,
} from "@/lib/hook/useStaff";
import { getApiErrorMessage } from "@/lib/api";
import type {
  StaffAction,
  StaffMember,
  Invitation,
} from "@/lib/interface/staff-interface";
import {
  RecordTable,
  dateTime,
} from "@/app/features/overview/_components/RecordView";
import RecordPagination from "@/app/features/overview/_components/RecordPagination";
import StaffDialog from "@/app/features/overview/staff/_components/StaffDialog";

const link = "cursor-pointer font-medium text-primary hover:underline";
function person(member: StaffMember | Invitation) {
  return (
    <div>
      <div className="font-medium text-foreground">
        {member.firstName} {member.lastName}
      </div>
      <div className="text-caption text-muted-foreground">{member.email}</div>
    </div>
  );
}
export default function StaffPage() {
  const identity = useAdminIdentity();
  const adminId = identity.data?.adminId;
  const [page, setPage] = useState(1);
  const [invitePage, setInvitePage] = useState(1);
  const [action, setAction] = useState<StaffAction | null>(null);
  const allowed = identity.data?.role === "SUPER_ADMIN" && !!adminId;
  const staff = useStaff(allowed ? adminId : "", page);
  const invites = useInvitations(allowed ? adminId : "", invitePage);
  if (identity.isPending)
    return (
      <div className="page-layout">
        <Skeleton className="h-10 w-48" />
        <Skeleton className="h-80 w-full" />
      </div>
    );
  if (identity.error)
    return (
      <div
        role="alert"
        className="page-layout flex flex-col items-center justify-center text-center"
        data-request-error=""
      >
        <p>{getApiErrorMessage(identity.error)}</p>
        <button className={link} onClick={() => identity.refetch()}>
          Retry
        </button>
      </div>
    );
  if (!allowed)
    return (
      <div className="page-layout">
        <h1 className="page-title">Staff</h1>
        <p className="text-center">
          Only super admins can manage staff access.
        </p>
      </div>
    );
  return (
    <div className="page-layout">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="page-title">Staff</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Manage platform roles, access and invitations.
          </p>
        </div>
        <button
          className="flex cursor-pointer items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground hover:bg-primary-hover"
          onClick={() => setAction({ kind: "invite" })}
        >
          <UserPlus size={16} /> Invite staff
        </button>
      </header>
      <Card className="gap-5 border-border shadow-xs">
        <h2 className="section-title px-5">Staff members</h2>
        <RecordTable
          columns={["Member", "Role", "Status", "Joined", "Actions"]}
          loading={staff.isPending}
          error={staff.error}
          retry={() => staff.refetch()}
          rows={(staff.data?.data ?? []).map((target) => ({
            id: target.id,
            cells: [
              person(target),
              target.role.replaceAll("_", " "),
              <span
                key="status"
                className={
                  target.isActive ? "text-success" : "text-muted-foreground"
                }
              >
                {target.isActive ? "Active" : "Inactive"}
              </span>,
              dateTime(target.createdAt),
              target.id === adminId ? (
                "You"
              ) : (
                <div key="actions" className="flex gap-4">
                  <button
                    className={link}
                    onClick={() => setAction({ kind: "role", target })}
                  >
                    Change role
                  </button>
                  <button
                    className={
                      target.isActive
                        ? "cursor-pointer font-medium text-destructive hover:underline"
                        : link
                    }
                    onClick={() =>
                      setAction({
                        kind: target.isActive ? "deactivate" : "reactivate",
                        target,
                      })
                    }
                  >
                    {target.isActive ? "Deactivate" : "Reactivate"}
                  </button>
                </div>
              ),
            ],
          }))}
        />
        {staff.data && (
          <RecordPagination
            {...staff.data.pagination}
            label="staff members"
            onPageChange={setPage}
          />
        )}
      </Card>
      <Card className="gap-5 border-border shadow-xs">
        <h2 className="section-title px-5">Pending invitations</h2>
        <RecordTable
          columns={["Recipient", "Role", "Sent", "Expires", "Actions"]}
          loading={invites.isPending}
          error={invites.error}
          retry={() => invites.refetch()}
          rows={(invites.data?.data ?? []).map((target) => ({
            id: target.id,
            cells: [
              person(target),
              target.role.replaceAll("_", " "),
              dateTime(target.createdAt),
              dateTime(target.expiresAt),
              <button
                key="revoke"
                className="cursor-pointer font-medium text-destructive hover:underline"
                onClick={() => setAction({ kind: "revoke", target })}
              >
                Revoke
              </button>,
            ],
          }))}
        />
        {invites.data && (
          <RecordPagination
            {...invites.data.pagination}
            label="invitations"
            onPageChange={setInvitePage}
          />
        )}
      </Card>
      {action && <StaffDialog action={action} close={() => setAction(null)} />}
    </div>
  );
}
