import { useQuery } from "@tanstack/react-query";
import { ClientHttps } from "@/lib/clientHtttp";
import type { RecordParams } from "@/lib/interface/pagination-interface";
export default function useRefunds(filters: RecordParams = {}) {
  return useQuery({
    queryKey: ["refunds", "list", filters],
    queryFn: ({ signal }) => ClientHttps.refunds(filters, signal),
    retry: false,
    staleTime: 30000,
  });
}
