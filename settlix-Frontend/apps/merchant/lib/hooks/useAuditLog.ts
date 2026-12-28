import { useQuery } from "@tanstack/react-query";
import { ClientHttps } from "@/lib/clientHttps";
import { useActiveMerchant } from "@/lib/hooks/useActiveMerchant";

export default function useAuditLog(logId: string) {
  const { merchantId } = useActiveMerchant();
  return useQuery({
    queryKey: ["merchants", "audit-log", merchantId, logId],
    queryFn: ({ signal }) => ClientHttps.auditLog(merchantId, logId, signal),
    enabled: Boolean(merchantId && logId),
    retry: false,
  });
}
