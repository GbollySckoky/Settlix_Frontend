import { useQuery } from "@tanstack/react-query";
import { ClientHttps } from "@/lib/clientHtttp";
import type { PaymentAttemptParams } from "@/lib/interface/payment-interface";

export default function usePaymentAttempts(
  id: string,
  params: PaymentAttemptParams = {},
) {
  return useQuery({
    queryKey: ["transactions", "attempts", id, params],
    queryFn: ({ signal }) =>
      ClientHttps.transactionAttempts(id, params, signal),
    enabled: Boolean(id),
    retry: false,
  });
}
