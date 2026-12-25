import { useQuery } from "@tanstack/react-query";
import { ClientHttps } from "@/lib/clientHtttp";

export default function useAuditLog(id: string) {
  return useQuery({
    queryKey: ["audit-logs", "detail", id],
    queryFn: ({ signal }) => ClientHttps.auditLog(id, signal),
    enabled: Boolean(id),
    retry: false,
  });
}
