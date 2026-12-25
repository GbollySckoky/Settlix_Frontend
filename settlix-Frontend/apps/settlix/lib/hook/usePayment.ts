import { useQuery } from "@tanstack/react-query";
import { ClientHttps } from "@/lib/clientHtttp";

export default function usePayment(id: string) {
  return useQuery({
    queryKey: ["transactions", "detail", id],
    queryFn: ({ signal }) => ClientHttps.transaction(id, signal),
    enabled: Boolean(id),
    retry: false,
  });
}
