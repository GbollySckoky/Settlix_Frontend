import { useQuery } from "@tanstack/react-query";
import { ClientHttps } from "@/lib/clientHtttp";

export default function useCustomer(id: string) {
  return useQuery({
    queryKey: ["customers", "detail", id],
    queryFn: ({ signal }) => ClientHttps.customer(id, signal),
    enabled: Boolean(id),
    retry: false,
  });
}
