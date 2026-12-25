import { useQuery } from "@tanstack/react-query";
import { ClientHttps } from "@/lib/clientHtttp";
import type { PaymentParams } from "@/lib/interface/payment-interface";

export default function usePayments(params: PaymentParams = {}) {
  return useQuery({
    queryKey: ["transactions", "list", params],
    queryFn: ({ signal }) => ClientHttps.transactions(params, signal),
    retry: false,
  });
}
