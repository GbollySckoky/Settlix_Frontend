import { useQuery } from "@tanstack/react-query";
import { ClientHttps } from "@/lib/clientHttps";
import { useActiveMerchant } from "@/lib/hooks/useActiveMerchant";
import type { MerchantAnalyticsFilters } from "@/lib/interfaces/merchant-interface";

export function useMerchantAnalytics(filters: MerchantAnalyticsFilters = {}) {
  const { merchantId } = useActiveMerchant();
  return useQuery({
    queryKey: ["merchants", "analytics", merchantId, filters],
    queryFn: ({ signal }) => ClientHttps.merchantAnalytics(merchantId, filters, signal),
    enabled: Boolean(merchantId),
    retry: false,
    staleTime: 60_000,
  });
}
