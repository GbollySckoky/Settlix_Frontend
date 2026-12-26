import { useQuery } from "@tanstack/react-query";
import { ClientHttps } from "@/lib/clientHtttp";
import type { RecordParams } from "@/lib/interface/pagination-interface";

export default function useUnreconciledPayments(params: RecordParams = {}) {
  return useQuery({
    queryKey: ["unreconciledPayments", "list", params],
    queryFn: ({ signal }) => ClientHttps.unreconciledPayments(params, signal),
    retry: false,
  });
}
