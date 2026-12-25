import { useQuery } from "@tanstack/react-query";
import { ClientHttps } from "@/lib/clientHtttp";

export default function useMerchantRouting(id: string) {
  return useQuery({
    queryKey: ["merchants", "routing", id],
    queryFn: ({ signal }) => ClientHttps.merchantRouting(id, signal),
    enabled: Boolean(id),
    retry: false,
  });
}
