import { RoleBased } from "@/lib/interface/role-based-enum";

export type StaffRole = RoleBased;
export const roles = [
  RoleBased.SUPPORT,
  RoleBased.FINANCE,
  RoleBased.ADMIN,
  RoleBased.SUPER_ADMIN,
] as const;
export interface StaffInvite {
  firstName: string;
  lastName: string;
  email: string;
  role: StaffRole;
}
export interface StaffMember extends StaffInvite {
  id: string;
  createdAt: string;
  isActive: boolean;
}
export interface Invitation extends StaffInvite {
  id: string;
  createdAt: string;
  expiresAt: string;
  invitedById: string;
}
export interface AdminIdentity {
  adminId: string;
  email: string;
  role: StaffRole;
}
export interface AcceptInvite {
  token: string;
  password: string;
}
export type StaffAction =
  | { kind: "invite" }
  | { kind: "revoke"; target: Invitation }
  | { kind: "role" | "deactivate" | "reactivate"; target: StaffMember };
export interface StaffDialogProps {
  action: StaffAction;
  close: () => void;
}
