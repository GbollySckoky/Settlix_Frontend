import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { getApiErrorMessage } from "@/lib/api";
import { ClientHttps } from "@/lib/clientHttps";
import { useActiveMerchant } from "@/lib/hooks/useActiveMerchant";
import type {
  RegisterProviderRequest,
  UpdateMerchantRoutingRequest,
  UpdateProviderStatusRequest,
  VerifyMerchantProviderRequest,
} from "@/lib/interfaces/merchant-interface";

export function useProviders() {
  const { merchantId } = useActiveMerchant();
  return useQuery({
    queryKey: ["merchants", "providers", merchantId],
    queryFn: ({ signal }) => ClientHttps.providers(merchantId, signal),
    enabled: Boolean(merchantId),
    retry: false,
  });
}

export function useRegisterProvider() {
  const { merchantId } = useActiveMerchant();
  const queryClient = useQueryClient();
  return useMutation({
    mutationKey: ["merchants", "providers", "register", merchantId],
    mutationFn: (payload: RegisterProviderRequest) =>
      ClientHttps.registerProvider(merchantId, payload),
    retry: false,
    onSuccess: async (response) => {
      toast.success(response.message || "Provider registered.");
      await queryClient.invalidateQueries({
        queryKey: ["merchants", "providers", merchantId],
      });
    },
    onError: (error) => toast.error(getApiErrorMessage(error)),
  });
}

export function useUpdateProviderStatus() {
  const { merchantId } = useActiveMerchant();
  const queryClient = useQueryClient();
  return useMutation({
    mutationKey: ["merchants", "providers", "status", merchantId],
    mutationFn: ({
      id,
      isActive,
    }: Pick<UpdateProviderStatusRequest, "id" | "isActive">) =>
      ClientHttps.updateProviderStatus({ merchantId, id, isActive }),
    retry: false,
    onSuccess: async (response) => {
      toast.success(response.message || "Provider status updated.");
      await Promise.all([
        queryClient.invalidateQueries({
          queryKey: ["merchants", "providers", merchantId],
        }),
        queryClient.invalidateQueries({
          queryKey: ["merchants", "routing", merchantId],
        }),
      ]);
    },
    onError: (error) => toast.error(getApiErrorMessage(error)),
  });
}

export function useVerifyMerchantProvider() {
  const { merchantId } = useActiveMerchant();
  const queryClient = useQueryClient();
  return useMutation({
    mutationKey: ["merchants", "providers", "verify", merchantId],
    mutationFn: ({ id }: Pick<VerifyMerchantProviderRequest, "id">) =>
      ClientHttps.verifyMerchantProvider({ merchantId, id }),
    retry: false,
    onSuccess: async (response) => {
      toast.success(response.message || "Provider credentials verified.");
      await Promise.all([
        queryClient.invalidateQueries({
          queryKey: ["merchants", "providers", merchantId],
        }),
        queryClient.invalidateQueries({
          queryKey: ["merchants", "routing", merchantId],
        }),
      ]);
    },
    onError: (error) => toast.error(getApiErrorMessage(error)),
  });
}

export function useMerchantRouting() {
  const { merchantId } = useActiveMerchant();
  return useQuery({
    queryKey: ["merchants", "routing", merchantId],
    queryFn: ({ signal }) => ClientHttps.merchantRouting(merchantId, signal),
    enabled: Boolean(merchantId),
    retry: false,
  });
}

export function useUpdateMerchantRouting() {
  const { merchantId } = useActiveMerchant();
  const queryClient = useQueryClient();
  return useMutation({
    mutationKey: ["merchants", "routing", "update", merchantId],
    mutationFn: ({
      providerId,
      priority,
    }: Pick<UpdateMerchantRoutingRequest, "providerId" | "priority">) =>
      ClientHttps.updateMerchantRouting({ merchantId, providerId, priority }),
    retry: false,
    onSuccess: async (response) => {
      toast.success(response.message || "Routing priority updated.");
      await queryClient.invalidateQueries({
        queryKey: ["merchants", "routing", merchantId],
      });
    },
    onError: (error) => toast.error(getApiErrorMessage(error)),
  });
}
