import { useQuery } from "@tanstack/react-query";
import { ClientHttps } from "@/lib/clientHtttp";

export default function useMerchant(id: string) {
  return useQuery({
    queryKey: ["merchants", "detail", id],
    queryFn: ({ signal }) => ClientHttps.merchant(id, signal),
    enabled: Boolean(id),
    retry: false,
  });
}
