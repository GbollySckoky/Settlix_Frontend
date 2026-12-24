import { useQuery } from "@tanstack/react-query";
import { ClientHttps } from "@/lib/clientHtttp";
import type { CustomerParams } from "@/lib/interface/customer-interface";

export default function useCustomers(params: CustomerParams = {}) {
  return useQuery({
    queryKey: ["customers", params],
    queryFn: ({ signal }) => ClientHttps.customers(params, signal),
  });
}
