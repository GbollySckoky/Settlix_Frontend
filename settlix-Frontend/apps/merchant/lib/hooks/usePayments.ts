import { useQuery } from "@tanstack/react-query";
import { ClientHttps } from "@/lib/clientHttps";
import { useActiveMerchant } from "@/lib/hooks/useActiveMerchant";

export function useMerchantPayments(page = 1, limit = 20) {
  const { merchantId } = useActiveMerchant();

  return useQuery({
    queryKey: ["merchants", "payments", merchantId, page, limit],
    queryFn: ({ signal }) =>
      ClientHttps.merchantPayments(merchantId, page, limit, signal),
    enabled: Boolean(merchantId),
    retry: false,
  });
}

export function useMerchantPayment(paymentId: string) {
  const { merchantId } = useActiveMerchant();

  return useQuery({
    queryKey: ["merchants", "payment", merchantId, paymentId],
    queryFn: ({ signal }) =>
      ClientHttps.merchantPayment(merchantId, paymentId, signal),
    enabled: Boolean(merchantId && paymentId),
    retry: false,
  });
}
