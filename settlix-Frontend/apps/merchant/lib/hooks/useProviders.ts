import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { getApiErrorMessage } from "@/lib/api";
import { ClientHttps } from "@/lib/clientHttps";
import { useActiveMerchant } from "@/lib/hooks/useActiveMerchant";
import type {
  RegisterProviderRequest,
  UpdateProviderStatusRequest,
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
      await queryClient.invalidateQueries({ queryKey: ["merchants", "providers", merchantId] });
    },
    onError: (error) => toast.error(getApiErrorMessage(error)),
  });
}

export function useUpdateProviderStatus() {
  const { merchantId } = useActiveMerchant();
  const queryClient = useQueryClient();
  return useMutation({
    mutationKey: ["merchants", "providers", "status", merchantId],
    mutationFn: ({ id, isActive }: Pick<UpdateProviderStatusRequest, "id" | "isActive">) =>
      ClientHttps.updateProviderStatus({ merchantId, id, isActive }),
    retry: false,
    onSuccess: async (response) => {
      toast.success(response.message || "Provider status updated.");
      await queryClient.invalidateQueries({ queryKey: ["merchants", "providers", merchantId] });
    },
    onError: (error) => toast.error(getApiErrorMessage(error)),
  });
}
