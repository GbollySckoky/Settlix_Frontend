import { useQuery } from "@tanstack/react-query";
import { ClientHttps } from "@/lib/clientHttps";
import { useActiveMerchant } from "@/lib/hooks/useActiveMerchant";
import type { MerchantPaymentAttemptFilters } from "@/lib/interfaces/merchant-interface";

export function useMerchantPaymentAttempts(
  filters: MerchantPaymentAttemptFilters = {},
) {
  const { merchantId } = useActiveMerchant();
  return useQuery({
    queryKey: ["merchants", "payment-attempts", merchantId, filters],
    queryFn: ({ signal }) =>
      ClientHttps.merchantPaymentAttempts(merchantId, filters, signal),
    enabled: Boolean(merchantId),
    retry: false,
  });
}

export function useMerchantPaymentAttemptHistory(
  paymentId: string,
  page = 1,
  limit = 20,
) {
  const { merchantId } = useActiveMerchant();
  return useQuery({
    queryKey: [
      "merchants",
      "payment-attempt-history",
      merchantId,
      paymentId,
      page,
      limit,
    ],
    queryFn: ({ signal }) =>
      ClientHttps.merchantPaymentAttemptHistory(
        merchantId,
        paymentId,
        page,
        limit,
        signal,
      ),
    enabled: Boolean(merchantId && paymentId),
    retry: false,
  });
}
