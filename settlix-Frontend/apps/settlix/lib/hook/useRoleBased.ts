import { hasPermission, type Permission } from "@/lib/constants/permissions";
import { useAdminIdentity } from "@/lib/hook/useStaff";

export default function useRoleBased() {
  const identity = useAdminIdentity();
  const role = identity.data?.role;

  return {
    admin: identity.data,
    role,
    isPending: identity.isPending,
    error: identity.error,
    refetch: identity.refetch,
    canAccess: (permission: Permission) => hasPermission(role, permission),
  };
}
