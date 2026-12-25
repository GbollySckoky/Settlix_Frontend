import { useQuery } from "@tanstack/react-query";
import { ClientHttps } from "@/lib/clientHtttp";
import type { MerchantTransactionParams } from "@/lib/interface/merchant-interface";
export default function useMerchantTransactions(
  id: string,
  params: MerchantTransactionParams = {},
) {
  return useQuery({
    queryKey: ["merchants", "transactions", id, params],
    queryFn: ({ signal }) =>
      ClientHttps.merchantTransactions(id, params, signal),
    enabled: Boolean(id),
    retry: false,
  });
}
