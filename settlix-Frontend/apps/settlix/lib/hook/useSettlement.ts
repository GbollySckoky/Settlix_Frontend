import { useQuery } from "@tanstack/react-query";
import { ClientHttps } from "@/lib/clientHtttp";

export default function useSettlement(id: string) {
  return useQuery({
    queryKey: ["settlements", "detail", id],
    queryFn: ({ signal }) => ClientHttps.settlement(id, signal),
    enabled: Boolean(id),
    retry: false,
  });
}
