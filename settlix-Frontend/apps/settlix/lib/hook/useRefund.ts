import { useQuery } from "@tanstack/react-query";
import { ClientHttps } from "@/lib/clientHtttp";

export default function useRefund(id: string) {
  return useQuery({
    queryKey: ["refunds", "detail", id],
    queryFn: ({ signal }) => ClientHttps.refund(id, signal),
    enabled: Boolean(id),
    retry: false,
  });
}
