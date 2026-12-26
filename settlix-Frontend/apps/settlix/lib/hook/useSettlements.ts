import { useQuery } from "@tanstack/react-query";
import { ClientHttps } from "@/lib/clientHtttp";
import type { RecordParams } from "@/lib/interface/pagination-interface";
export default function useSettlements(filters: RecordParams = {}) {
  return useQuery({
    queryKey: ["settlements", "list", filters],
    queryFn: ({ signal }) => ClientHttps.settlements(filters, signal),
    retry: false,
    staleTime: 30000,
  });
}
