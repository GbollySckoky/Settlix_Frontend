import { useQuery } from "@tanstack/react-query";
import { ClientHttps } from "@/lib/clientHttps";
import { useActiveMerchant } from "@/lib/hooks/useActiveMerchant";
import type { AuditLogFilters } from "@/lib/interfaces/merchant-interface";

export default function useAuditLogs(filters: AuditLogFilters = {}) {
  const { merchantId } = useActiveMerchant();
  return useQuery({
    queryKey: ["merchants", "audit-logs", merchantId, filters],
    queryFn: ({ signal }) => ClientHttps.auditLogs(merchantId, filters, signal),
    enabled: Boolean(merchantId),
    retry: false,
  });
}
