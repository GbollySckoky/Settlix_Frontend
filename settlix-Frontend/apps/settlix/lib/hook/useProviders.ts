import { useQuery } from "@tanstack/react-query";
import { ClientHttps } from "@/lib/clientHtttp";
import type { ProviderParams } from "@/lib/interface/provider-interface";

export default function useProviders(params: ProviderParams = {}) {
  return useQuery({
    queryKey: ["providers", "list", params],
    queryFn: ({ signal }) => ClientHttps.providers(params, signal),
    retry: false,
  });
}
