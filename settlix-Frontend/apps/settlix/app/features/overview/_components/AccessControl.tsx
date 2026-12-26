import useMerchantStatus from "@/lib/hook/useMerchantStatus";
import { useUserStatus } from "@/lib/hook/useMerchantUser";
import useRoleBased from "@/lib/hook/useRoleBased";
import type { AccessControlProps } from "@/lib/interface/merchant-interface";

export default function AccessControl({
  kind,
  id,
  name,
  suspended,
}: AccessControlProps) {
  const { canAccess } = useRoleBased();
  const merchant = useMerchantStatus(
    suspended ? "reactivateMerchant" : "suspendMerchant",
  );
  const user = useUserStatus();
  if (
    !canAccess(kind === "merchant" ? "merchants.manage" : "users.manage")
  )
    return null;
  const action = suspended ? "Reactivate" : "Suspend";
  const consequence =
    kind === "merchant"
      ? suspended
        ? "Restore checkout access."
        : "Block new checkouts, payment initialization and retries."
      : suspended
        ? "Restore login access."
        : "End active sessions and block sign-in.";
  function confirmChange() {
    if (!window.confirm(action + " " + name + "? " + consequence)) return;
    if (kind === "merchant") merchant.mutate(id);
    else user.mutate({ id, isSuspended: !suspended });
  }
  const busy = merchant.isPending || user.isPending;
  return (
    <button
      type="button"
      disabled={busy}
      className={
        "cursor-pointer rounded-lg border bg-card px-4 py-2 text-sm font-medium disabled:opacity-50 " +
        (suspended ? "text-primary" : "text-destructive")
      }
      onClick={confirmChange}
    >
      {busy ? "Updating…" : action + " " + kind}
    </button>
  );
}
