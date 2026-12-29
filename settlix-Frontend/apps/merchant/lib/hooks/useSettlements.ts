import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { getApiErrorMessage } from "@/lib/api";
import { ClientHttps } from "@/lib/clientHttps";
import { useActiveMerchant } from "@/lib/hooks/useActiveMerchant";
import type { CreateMerchantSettlementRequest } from "@/lib/interfaces/merchant-interface";

export function useSettlements(page = 1, limit = 20) {
  const { merchantId } = useActiveMerchant();
  return useQuery({
    queryKey: ["merchants", "settlements", merchantId, page, limit],
    queryFn: ({ signal }) =>
      ClientHttps.merchantSettlements(merchantId, page, limit, signal),
    enabled: Boolean(merchantId),
    retry: false,
  });
}

export function useSettlement(settlementId: string) {
  const { merchantId } = useActiveMerchant();
  return useQuery({
    queryKey: ["merchants", "settlement", merchantId, settlementId],
    queryFn: ({ signal }) =>
      ClientHttps.merchantSettlement(merchantId, settlementId, signal),
    enabled: Boolean(merchantId && settlementId),
    retry: false,
  });
}

export function useCreateSettlement() {
  const { merchantId } = useActiveMerchant();
  const queryClient = useQueryClient();
  return useMutation({
    mutationKey: ["merchants", "settlements", "create", merchantId],
    mutationFn: (payload: CreateMerchantSettlementRequest) =>
      ClientHttps.createMerchantSettlement(merchantId, payload),
    retry: false,
    onSuccess: async (response) => {
      toast.success(response.message || "Settlement batch recorded.");
      await queryClient.invalidateQueries({
        queryKey: ["merchants", "settlements", merchantId],
      });
    },
    onError: (error) => toast.error(getApiErrorMessage(error)),
  });
}

export function useReportSettlementReceipt(settlementId: string) {
  const { merchantId } = useActiveMerchant();
  const queryClient = useQueryClient();
  return useMutation({
    mutationKey: [
      "merchants",
      "settlements",
      "receipt",
      merchantId,
      settlementId,
    ],
    mutationFn: (receivedAmount: string) =>
      ClientHttps.reportMerchantSettlementReceipt(merchantId, settlementId, {
        receivedAmount,
      }),
    retry: false,
    onSuccess: async (response) => {
      toast.success(response.message || "Settlement receipt reported.");
      await Promise.all([
        queryClient.invalidateQueries({
          queryKey: ["merchants", "settlement", merchantId, settlementId],
        }),
        queryClient.invalidateQueries({
          queryKey: ["merchants", "settlements", merchantId],
        }),
      ]);
    },
    onError: (error) => toast.error(getApiErrorMessage(error)),
  });
}
