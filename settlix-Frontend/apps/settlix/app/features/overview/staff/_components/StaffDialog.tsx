import { useEffect, useRef } from "react";
import { roles, type StaffDialogProps } from "@/lib/interface/staff-interface";
import { useStaffAction } from "@/lib/hook/useStaff";
import { getApiErrorMessage } from "@/lib/api";

const field =
  "mt-1.5 block w-full rounded-lg border border-input bg-background px-3 py-2.5 focus:outline-primary";
export default function StaffDialog({ action, close }: StaffDialogProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const mutation = useStaffAction(action);
  useEffect(() => {
    const el = dialog.current!;
    el.showModal();
    return () => el.close();
  }, []);
  const title = {
    invite: "Invite staff",
    revoke: "Revoke invitation",
    role: "Change role",
    deactivate: "Deactivate access",
    reactivate: "Reactivate access",
  }[action.kind];
  const danger = action.kind === "revoke" || action.kind === "deactivate";
  return (
    <dialog
      ref={dialog}
      aria-labelledby="staff-dialog"
      onCancel={(e) => {
        e.preventDefault();
        if (!mutation.isPending) close();
      }}
      className="m-auto w-[min(28rem,92vw)] rounded-2xl bg-card p-6 text-foreground shadow-xl backdrop:bg-foreground/40"
    >
      <form
        className="grid gap-4 text-sm"
        onSubmit={(e) => {
          e.preventDefault();
          mutation.mutate(new FormData(e.currentTarget), { onSuccess: close });
        }}
      >
        <h2 className="section-title" id="staff-dialog">
          {title}
        </h2>
        {action.kind === "invite" ? (
          <>
            <p className="text-muted-foreground">
              The email invitation expires in 24 hours and replaces any pending
              invitation for this address.
            </p>
            <label>
              First name
              <input
                className={field}
                required
                pattern=".*\S.*"
                name="firstName"
                maxLength={100}
              />
            </label>
            <label>
              Last name
              <input
                className={field}
                required
                pattern=".*\S.*"
                name="lastName"
                maxLength={100}
              />
            </label>
            <label>
              Email address
              <input
                className={field}
                required
                name="email"
                type="email"
                maxLength={254}
              />
            </label>
          </>
        ) : (
          <p className="break-words">
            {action.target.email} · {action.target.role.replaceAll("_", " ")}
          </p>
        )}
        {action.kind === "deactivate" && (
          <p>
            This stops sign-in and revokes pending invitations for this staff
            member.
          </p>
        )}
        {action.kind === "reactivate" && (
          <p>This restores platform access with the role shown above.</p>
        )}
        {action.kind === "revoke" && (
          <p>The recipient will no longer be able to use this invitation.</p>
        )}
        {(action.kind === "invite" || action.kind === "role") && (
          <label>
            Platform role
            <select required name="role" defaultValue="" className={field}>
              <option disabled value="">
                Choose a role
              </option>
              {roles.map((role) => (
                <option
                  key={role}
                  value={role}
                  disabled={
                    action.kind === "role" && role === action.target.role
                  }
                >
                  {role.replaceAll("_", " ")}
                </option>
              ))}
            </select>
          </label>
        )}
        {mutation.error && (
          <p role="alert" className="text-center text-destructive">
            {getApiErrorMessage(mutation.error)}
          </p>
        )}
        <div className="mt-2 flex justify-end gap-3">
          <button
            disabled={mutation.isPending}
            type="button"
            className="cursor-pointer rounded-lg border px-4 py-2"
            onClick={close}
          >
            Cancel
          </button>
          <button
            disabled={mutation.isPending}
            className={
              "cursor-pointer rounded-lg px-4 py-2 font-medium text-primary-foreground disabled:opacity-60 " +
              (danger ? "bg-destructive" : "bg-primary hover:bg-primary-hover")
            }
          >
            {mutation.isPending
              ? "Saving…"
              : action.kind === "invite"
                ? "Send invitation"
                : title}
          </button>
        </div>
      </form>
    </dialog>
  );
}
