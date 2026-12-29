import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { getApiErrorMessage } from "@/lib/api";
import { ClientHttps } from "@/lib/clientHttps";
import { useActiveMerchant } from "@/lib/hooks/useActiveMerchant";
import type { CreateMerchantRefundRequest } from "@/lib/interfaces/merchant-interface";

export function useRefunds(page = 1, limit = 20) {
  const { merchantId } = useActiveMerchant();
  return useQuery({
    queryKey: ["merchants", "refunds", merchantId, page, limit],
    queryFn: ({ signal }) =>
      ClientHttps.merchantRefunds(merchantId, page, limit, signal),
    enabled: Boolean(merchantId),
    retry: false,
  });
}

export function useRefund(refundId: string) {
  const { merchantId } = useActiveMerchant();
  return useQuery({
    queryKey: ["merchants", "refund", merchantId, refundId],
    queryFn: ({ signal }) =>
      ClientHttps.merchantRefund(merchantId, refundId, signal),
    enabled: Boolean(merchantId && refundId),
    retry: false,
  });
}

export function useCreateRefund() {
  const { merchantId } = useActiveMerchant();
  const queryClient = useQueryClient();
  return useMutation({
    mutationKey: ["merchants", "refunds", "create", merchantId],
    mutationFn: (payload: CreateMerchantRefundRequest) =>
      ClientHttps.createMerchantRefund(merchantId, payload),
    retry: false,
    onSuccess: async (response) => {
      toast.success(response.message || "Refund request submitted.");
      await queryClient.invalidateQueries({
        queryKey: ["merchants", "refunds", merchantId],
      });
    },
    onError: (error) => toast.error(getApiErrorMessage(error)),
  });
}

export function useRefreshRefund(refundId: string) {
  const { merchantId } = useActiveMerchant();
  const queryClient = useQueryClient();
  return useMutation({
    mutationKey: ["merchants", "refunds", "refresh", merchantId, refundId],
    mutationFn: () => ClientHttps.refreshMerchantRefund(merchantId, refundId),
    retry: false,
    onSuccess: async (response) => {
      toast.success(response.message || "Refund status refreshed.");
      await Promise.all([
        queryClient.invalidateQueries({
          queryKey: ["merchants", "refund", merchantId, refundId],
        }),
        queryClient.invalidateQueries({
          queryKey: ["merchants", "refunds", merchantId],
        }),
      ]);
    },
    onError: (error) => toast.error(getApiErrorMessage(error)),
  });
}
