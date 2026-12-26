import type { StaffRole } from "@/lib/interface/staff-interface";

export const permissions = [
  "overview.view",
  "payments.view",
  "users.view",
  "members.view",
  "merchants.view",
  "providers.view",
  "reconciliation.view",
  "refunds.view",
  "settlements.view",
  "ledger.view",
  "webhooks.view",
  "auditLogs.view",
  "staff.manage",
  "users.manage",
  "merchants.manage",
  "webhooks.retry",
  "merchantRouting.update",
] as const;

export type Permission = (typeof permissions)[number];

const operationalPermissions: Permission[] = [
  "overview.view",
  "payments.view",
  "users.view",
  "members.view",
  "merchants.view",
  "providers.view",
  "reconciliation.view",
  "refunds.view",
  "settlements.view",
  "webhooks.view",
  "auditLogs.view",
  "users.manage",
  "merchants.manage",
  "webhooks.retry",
  "merchantRouting.update",
];

const allPermissions = [...permissions];

const rolePermissions: Record<StaffRole, readonly Permission[]> = {
  SUPER_ADMIN: allPermissions,
  ADMIN: operationalPermissions,
  FINANCE: [
    "overview.view",
    "payments.view",
    "members.view",
    "merchants.view",
    "providers.view",
    "reconciliation.view",
    "refunds.view",
    "settlements.view",
    "ledger.view",
  ],
  SUPPORT: [
    "payments.view",
    "users.view",
    "members.view",
    "merchants.view",
    "providers.view",
    "refunds.view",
    "webhooks.view",
  ],
};

export function hasPermission(
  role: StaffRole | undefined,
  permission: Permission,
) {
  return role ? rolePermissions[role].includes(permission) : false;
}

const routePermissions: { path: string; permission: Permission }[] = [
  { path: "/staff", permission: "staff.manage" },
  { path: "/audit-logs", permission: "auditLogs.view" },
  { path: "/ledger", permission: "ledger.view" },
  { path: "/finance/refunds", permission: "refunds.view" },
  { path: "/finance/settlements", permission: "settlements.view" },
  { path: "/finance", permission: "refunds.view" },
  { path: "/reconciliation", permission: "reconciliation.view" },
  { path: "/webhooks", permission: "webhooks.view" },
  { path: "/providers", permission: "providers.view" },
  { path: "/payments", permission: "payments.view" },
  { path: "/users/members", permission: "members.view" },
  { path: "/users", permission: "users.view" },
  { path: "/merchants", permission: "merchants.view" },
  { path: "/", permission: "overview.view" },
];

const sortedRoutePermissions = [...routePermissions].sort(
  (a, b) => b.path.length - a.path.length,
);

export function permissionForPath(pathname: string): Permission | undefined {
  return sortedRoutePermissions.find(({ path }) =>
    path === "/"
      ? pathname === "/"
      : pathname === path || pathname.startsWith(path + "/"),
  )?.permission;
}
