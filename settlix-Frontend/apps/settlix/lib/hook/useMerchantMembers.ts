import { useQuery } from "@tanstack/react-query";
import { ClientHttps } from "@/lib/clientHtttp";
import type { PaginationParams } from "@/lib/interface/pagination-interface";
export default function useMerchantMembers(
  id: string,
  params: PaginationParams = {},
) {
  return useQuery({
    queryKey: ["merchants", "members", id, params],
    queryFn: ({ signal }) => ClientHttps.merchantMembers(id, params, signal),
    enabled: Boolean(id),
    retry: false,
  });
}
