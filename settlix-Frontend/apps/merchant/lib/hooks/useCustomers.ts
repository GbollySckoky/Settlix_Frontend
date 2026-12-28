import { useQuery } from "@tanstack/react-query";
import { ClientHttps } from "@/lib/clientHttps";
import { useActiveMerchant } from "@/lib/hooks/useActiveMerchant";
import type { CustomerFilters } from "@/lib/interfaces/merchant-interface";

export function useCustomers(filters: CustomerFilters = {}) {
  const { merchantId } = useActiveMerchant();
  return useQuery({
    queryKey: ["merchants", "customers", merchantId, filters],
    queryFn: ({ signal }) => ClientHttps.customers(merchantId, filters, signal),
    enabled: Boolean(merchantId),
    retry: false,
  });
}

export function useCustomerByEmail(email: string) {
  const { merchantId } = useActiveMerchant();
  const normalizedEmail = email.trim();
  return useQuery({
    queryKey: ["merchants", "customer-by-email", merchantId, normalizedEmail],
    queryFn: ({ signal }) =>
      ClientHttps.customerByEmail(merchantId, normalizedEmail, signal),
    enabled: Boolean(merchantId && normalizedEmail),
    retry: false,
  });
}

export function useCustomer(customerId: string) {
  const { merchantId } = useActiveMerchant();
  return useQuery({
    queryKey: ["merchants", "customer", merchantId, customerId],
    queryFn: ({ signal }) => ClientHttps.customer(merchantId, customerId, signal),
    enabled: Boolean(merchantId && customerId),
    retry: false,
  });
}
