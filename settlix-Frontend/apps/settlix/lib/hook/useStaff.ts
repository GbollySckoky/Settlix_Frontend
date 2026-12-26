import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { ClientHttps as client } from "@/lib/clientHtttp";
import { roles, type StaffAction } from "@/lib/interface/staff-interface";
import { toast } from "react-toastify";
import { useRouter } from "next/navigation";
import { PublicRoutes } from "@/lib/constants/route";

export function useAdminIdentity() {
  return useQuery({
    queryKey: ["adminIdentity"],
    queryFn: ({ signal }) => client.me(signal),
    retry: false,
    gcTime: 0,
    staleTime: 0,
    refetchOnMount: "always",
  });
}
export function useStaff(adminId: string, page: number) {
  return useQuery({
    enabled: !!adminId,
    queryKey: ["staff", adminId, page],
    queryFn: ({ signal }) => client.staff(page, signal),
    retry: false,
  });
}
export function useInvitations(adminId: string, page: number) {
  return useQuery({
    enabled: !!adminId,
    queryKey: ["invitations", adminId, page],
    queryFn: ({ signal }) => client.invitations(page, signal),
    retry: false,
  });
}
export function useStaffAction(action: StaffAction) {
  const cache = useQueryClient();
  return useMutation({
    retry: false,
    mutationFn: async (form: FormData) => {
      const role = roles.find((value) => value === form.get("role"));
      if (action.kind === "invite" || action.kind === "role") {
        if (!role) throw new Error("Select a role");
        if (action.kind === "role") return client.role(action.target.id, role);
        return client.invite({
          firstName: String(form.get("firstName")).trim(),
          lastName: String(form.get("lastName")).trim(),
          email: String(form.get("email")).trim(),
          role,
        });
      }
      return client[action.kind](action.target.id);
    },
    onSuccess: async () => {
      toast.success(
        {
          invite: "Invitation sent",
          role: "Role updated",
          revoke: "Invitation revoked",
          deactivate: "Staff member deactivated",
          reactivate: "Staff member reactivated",
        }[action.kind],
      );
      const keys =
        action.kind === "deactivate"
          ? ["staff", "invitations"]
          : [
              action.kind === "invite" || action.kind === "revoke"
                ? "invitations"
                : "staff",
            ];
      await Promise.all(
        keys.map((key) => cache.invalidateQueries({ queryKey: [key] })),
      );
    },
  });
}
export function useAcceptInvite() {
  const router = useRouter();
  return useMutation({
    mutationFn: client.acceptInvite,
    retry: false,
    gcTime: 0,
    onSuccess: () => {
      toast.success("Invitation accepted. Sign in with your new password.");
      router.replace(PublicRoutes.login);
    },
  });
}
