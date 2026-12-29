import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { getApiErrorMessage } from "@/lib/api";
import { ClientHttps } from "@/lib/clientHttps";
import { useActiveMerchant } from "@/lib/hooks/useActiveMerchant";
import type { ReconciliationFilters } from "@/lib/interfaces/merchant-interface";

export function useReconciliations(filters: ReconciliationFilters = {}) {
  const { merchantId } = useActiveMerchant();
  return useQuery({
    queryKey: ["merchants", "reconciliations", merchantId, filters],
    queryFn: ({ signal }) => ClientHttps.reconciliations(merchantId, filters, signal),
    enabled: Boolean(merchantId),
    retry: false,
  });
}

export function useReconcilePayment(merchantId: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationKey: ["merchants", "reconcile-payment", merchantId],
    mutationFn: (paymentId: string) =>
      ClientHttps.reconcilePayment(merchantId, paymentId),
    retry: false,
    onSuccess: async (response) => {
      toast.success(response.message || "Reconciliation check completed.");
      await queryClient.invalidateQueries({
        queryKey: ["merchants", "reconciliations", merchantId],
      });
    },
    onError: (error) => toast.error(getApiErrorMessage(error)),
  });
}
