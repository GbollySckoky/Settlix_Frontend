import { useQuery } from "@tanstack/react-query";
import { ClientHttps } from "@/lib/clientHtttp";
import type { PaymentAttemptParams } from "@/lib/interface/payment-interface";

export default function useAllPaymentAttempts(filters: PaymentAttemptParams = {}) {
  return useQuery({
    queryKey: ["payment-attempts", filters],
    queryFn: ({ signal }) => ClientHttps.paymentAttempts(filters, signal),
    retry: false,
  });
}
