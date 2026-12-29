import type { MerchantMemberRole } from "./interfaces/merchant-interface";

export type MerchantPermission =
  | "overview.view"
  | "payments.view"
  | "checkoutSessions.create"
  | "customers.view"
  | "providers.view"
  | "providers.manage"
  | "reconciliation.run"
  | "ledger.view"
  | "ledger.manage"
  | "settlements.view"
  | "settlements.manage"
  | "refunds.view"
  | "refunds.manage"
  | "webhooks.manage"
  | "apiKeys.manage"
  | "auditLogs.view"
  | "settings.manage"
  | "members.manage";

const ownerPermissions: MerchantPermission[] = [
  "overview.view", "payments.view", "checkoutSessions.create", "customers.view", "providers.view",
  "providers.manage", "reconciliation.run", "ledger.view", "ledger.manage",
  "settlements.view", "settlements.manage", "refunds.view", "refunds.manage",
  "webhooks.manage", "apiKeys.manage", "auditLogs.view", "settings.manage", "members.manage",
];

const rolePermissions: Record<MerchantMemberRole, readonly MerchantPermission[]> = {
  OWNER: ownerPermissions,
  ADMIN: ["overview.view", "payments.view", "checkoutSessions.create", "customers.view", "providers.view"],
  FINANCE: [
    "payments.view", "customers.view", "refunds.view", "ledger.view",
    "reconciliation.run", "settlements.view", "settlements.manage",
  ],
  DEVELOPER: ["customers.view", "providers.view"],
  VIEWER: ["customers.view", "providers.view"],
};

const roleNames: MerchantMemberRole[] = ["OWNER", "ADMIN", "DEVELOPER", "FINANCE", "VIEWER"];

export function normalizeMerchantRole(role: MerchantMemberRole | number | null | undefined) {
  return typeof role === "number" ? roleNames[role] : role;
}

export function hasMerchantPermission(
  role: MerchantMemberRole | number | null | undefined,
  permission: MerchantPermission,
) {
  const normalizedRole = normalizeMerchantRole(role);
  return normalizedRole ? rolePermissions[normalizedRole]?.includes(permission) ?? false : false;
}

export function permissionForMerchantPath(pathname: string): MerchantPermission | undefined {
  if (pathname === "/" || pathname === "") return "overview.view";
  if (/^\/payments(?:\/|$)/.test(pathname)) return "payments.view";
  if (/^\/customers(?:\/|$)/.test(pathname)) return "customers.view";
  if (/^\/providers(?:\/|$)/.test(pathname)) return "providers.view";
  if (/^\/reconciliation(?:\/|$)/.test(pathname)) return "reconciliation.run";
  if (/^\/ledger(?:\/|$)/.test(pathname)) return "ledger.view";
  if (/^\/settlements(?:\/|$)/.test(pathname)) return "settlements.view";
  if (/^\/refunds(?:\/|$)/.test(pathname)) return "refunds.view";
  if (/^\/webhooks(?:\/|$)/.test(pathname)) return "webhooks.manage";
  if (/^\/api-keys(?:\/|$)/.test(pathname)) return "apiKeys.manage";
  if (/^\/audit-logs(?:\/|$)/.test(pathname)) return "auditLogs.view";
  if (/^\/settings(?:\/|$)/.test(pathname)) return "settings.manage";
  if (/^\/merchants(?:\/|$)/.test(pathname)) return "members.manage";
  return undefined;
}
