import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { getApiErrorMessage } from "@/lib/api";
import { ClientHttps } from "@/lib/clientHttps";
import { useActiveMerchant } from "@/lib/hooks/useActiveMerchant";
import type { CreateMerchantApiKeyRequest } from "@/lib/interfaces/merchant-interface";

export function useMerchantApiKeys() {
  const { merchantId } = useActiveMerchant();
  return useQuery({
    queryKey: ["merchants", "api-keys", merchantId],
    queryFn: ({ signal }) => ClientHttps.merchantApiKeys(merchantId, signal),
    enabled: Boolean(merchantId),
    retry: false,
  });
}

export function useCreateMerchantApiKey() {
  const { merchantId } = useActiveMerchant();
  const queryClient = useQueryClient();
  return useMutation({
    mutationKey: ["merchants", "api-keys", "create", merchantId],
    mutationFn: (payload: CreateMerchantApiKeyRequest) =>
      ClientHttps.createMerchantApiKey(merchantId, payload),
    retry: false,
    onSuccess: async () => {
      toast.success("API key created. Copy its secret now; it will not be shown again.");
      await queryClient.invalidateQueries({
        queryKey: ["merchants", "api-keys", merchantId],
      });
    },
    onError: (error) => toast.error(getApiErrorMessage(error)),
  });
}

export function useRevokeMerchantApiKey() {
  const { merchantId } = useActiveMerchant();
  const queryClient = useQueryClient();
  return useMutation({
    mutationKey: ["merchants", "api-keys", "revoke", merchantId],
    mutationFn: (keyId: string) =>
      ClientHttps.revokeMerchantApiKey(merchantId, keyId),
    retry: false,
    onSuccess: async () => {
      toast.success("API key revoked.");
      await queryClient.invalidateQueries({
        queryKey: ["merchants", "api-keys", merchantId],
      });
    },
    onError: (error) => toast.error(getApiErrorMessage(error)),
  });
}
