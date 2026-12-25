import { useQuery } from "@tanstack/react-query";
import { ClientHttps } from "@/lib/clientHtttp";
import type { RecordParams } from "@/lib/interface/pagination-interface";

export default function useAuditLogs(params: RecordParams = {}) {
  return useQuery({
    queryKey: ["audit-logs", "list", params],
    queryFn: ({ signal }) => ClientHttps.auditLogs(params, signal),
    retry: false,
  });
}
