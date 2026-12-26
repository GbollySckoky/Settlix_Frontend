import { useQuery } from "@tanstack/react-query";
import { ClientHttps } from "@/lib/clientHtttp";
import type { ReconciliationParams } from "@/lib/interface/reconciliation-interface";

export default function useReconciliations(params: ReconciliationParams = {}) {
  return useQuery({
    queryKey: ["reconciliations", "list", params],
    queryFn: ({ signal }) => ClientHttps.reconciliations(params, signal),
    retry: false,
  });
}
