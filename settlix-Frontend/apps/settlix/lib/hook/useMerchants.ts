import { useQuery } from "@tanstack/react-query";
import { ClientHttps } from "@/lib/clientHtttp";
import type { MerchantParams } from "@/lib/interface/merchant-interface";
export default function useMerchants(params: MerchantParams = {}) {
  return useQuery({
    queryKey: ["merchants", "list", params],
    queryFn: ({ signal }) => ClientHttps.merchants(params, signal),

    retry: false,
  });
}
