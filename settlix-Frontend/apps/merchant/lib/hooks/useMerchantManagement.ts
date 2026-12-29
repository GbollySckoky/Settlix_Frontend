import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { getApiErrorMessage } from "@/lib/api";
import { ClientHttps } from "@/lib/clientHttps";
import type {
  CreateMerchantRequest,
  InviteMerchantMemberRequest,
  UpdateMerchantRequest,
  UpdateMerchantMemberRoleRequest,
} from "@/lib/interfaces/merchant-interface";

export function useMerchants() {
  return useQuery({
    queryKey: ["merchants", "list"],
    queryFn: ({ signal }) => ClientHttps.merchants(signal),
    retry: false,
  });
}

export function useMerchant(merchantId: string) {
  return useQuery({
    queryKey: ["merchants", "detail", merchantId],
    queryFn: ({ signal }) => ClientHttps.merchant(merchantId, signal),
    enabled: Boolean(merchantId),
    retry: false,
  });
}

export function useMerchantMe(merchantId: string) {
  return useQuery({
    queryKey: ["merchants", "me", merchantId],
    queryFn: ({ signal }) => ClientHttps.merchantMe(merchantId, signal),
    enabled: Boolean(merchantId),
    retry: false,
  });
}

export function useMerchantMembers(merchantId: string, page = 1, limit = 20) {
  return useQuery({
    queryKey: ["merchants", "members", merchantId, page, limit],
    queryFn: ({ signal }) =>
      ClientHttps.merchantMembers(merchantId, page, limit, signal),
    enabled: Boolean(merchantId),
    retry: false,
  });
}

export function useCreateMerchant() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationKey: ["merchants", "create"],
    mutationFn: (payload: CreateMerchantRequest) =>
      ClientHttps.createMerchant(payload),
    retry: false,
    onSuccess: async (response) => {
      toast.success(response.message || "Merchant created.");
      await queryClient.invalidateQueries({ queryKey: ["merchants", "list"] });
    },
    onError: (error) => toast.error(getApiErrorMessage(error)),
  });
}

export function useUpdateMerchant(merchantId: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationKey: ["merchants", "update", merchantId],
    mutationFn: (payload: UpdateMerchantRequest) =>
      ClientHttps.updateMerchant(merchantId, payload),
    retry: false,
    onSuccess: async (response) => {
      toast.success(response.message || "Merchant profile updated.");
      await Promise.all([
        queryClient.invalidateQueries({
          queryKey: ["merchants", "detail", merchantId],
        }),
        queryClient.invalidateQueries({ queryKey: ["merchants", "list"] }),
      ]);
    },
    onError: (error) => toast.error(getApiErrorMessage(error)),
  });
}

export function useInviteMerchantMember(merchantId: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationKey: ["merchants", "invite", merchantId],
    mutationFn: (payload: InviteMerchantMemberRequest) =>
      ClientHttps.inviteMerchantMember({ merchantId, ...payload }),
    retry: false,
    onSuccess: async (response) => {
      toast.success(response.message || "Invitation sent.");
      await Promise.all([
        queryClient.invalidateQueries({
          queryKey: ["merchants", "members", merchantId],
        }),
        queryClient.invalidateQueries({
          queryKey: ["merchants", "invitations", merchantId],
        }),
      ]);
    },
    onError: (error) => toast.error(getApiErrorMessage(error)),
  });
}

export function useMerchantInvitations(
  merchantId: string,
  page = 1,
  limit = 20,
) {
  return useQuery({
    queryKey: ["merchants", "invitations", merchantId, page, limit],
    queryFn: ({ signal }) =>
      ClientHttps.merchantInvitations(merchantId, page, limit, signal),
    enabled: Boolean(merchantId),
    retry: false,
  });
}

export function useRevokeMerchantInvitation(merchantId: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationKey: ["merchants", "revoke-invitation", merchantId],
    mutationFn: (invitationId: string) =>
      ClientHttps.revokeMerchantInvitation(merchantId, invitationId),
    retry: false,
    onSuccess: async (response) => {
      toast.success(response.message || "Invitation revoked.");
      await queryClient.invalidateQueries({
        queryKey: ["merchants", "invitations", merchantId],
      });
    },
    onError: (error) => toast.error(getApiErrorMessage(error)),
  });
}

export function useUpdateMerchantMemberRole(merchantId: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationKey: ["merchants", "member-role", merchantId],
    mutationFn: ({
      memberId,
      role,
    }: Omit<UpdateMerchantMemberRoleRequest, "merchantId">) =>
      ClientHttps.updateMerchantMemberRole({ merchantId, memberId, role }),
    retry: false,
    onSuccess: async (response) => {
      toast.success(response.message || "Member role updated.");
      await queryClient.invalidateQueries({
        queryKey: ["merchants", "members", merchantId],
      });
    },
    onError: (error) => toast.error(getApiErrorMessage(error)),
  });
}

export function useRemoveMerchantMember(merchantId: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationKey: ["merchants", "remove-member", merchantId],
    mutationFn: (memberId: string) =>
      ClientHttps.removeMerchantMember(merchantId, memberId),
    retry: false,
    onSuccess: async (response) => {
      toast.success(response.message || "Member removed from this merchant.");
      await queryClient.invalidateQueries({
        queryKey: ["merchants", "members", merchantId],
      });
    },
    onError: (error) => toast.error(getApiErrorMessage(error)),
  });
}

export function useAcceptMerchantInvitation() {
  return useMutation({
    mutationKey: ["merchants", "accept-invitation"],
    mutationFn: ClientHttps.acceptMerchantInvitation,
    retry: false,
    onSuccess: (response) => {
      toast.success(response.message || "Invitation accepted.");
    },
    onError: (error) => toast.error(getApiErrorMessage(error)),
  });
}
