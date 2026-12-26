import { useQuery } from "@tanstack/react-query";
import { ClientHttps } from "@/lib/clientHtttp";

export default function useReconciliation(id: string) {
  return useQuery({
    queryKey: ["reconciliations", "detail", id],
    queryFn: ({ signal }) => ClientHttps.reconciliation(id, signal),
    enabled: Boolean(id),
    retry: false,
  });
}
