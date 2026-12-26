export const RoleBased = {
  SUPER_ADMIN: "SUPER_ADMIN",
  ADMIN: "ADMIN",
  FINANCE: "FINANCE",
  SUPPORT: "SUPPORT",
} as const;

export type RoleBased = (typeof RoleBased)[keyof typeof RoleBased];
