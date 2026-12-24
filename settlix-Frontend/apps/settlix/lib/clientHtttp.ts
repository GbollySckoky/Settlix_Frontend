import { api } from "@/lib/api";
import { ENDPOINTURL } from "@/lib/constants/endpoint";
import type {
  Customer,
  CustomerDetails,
  CustomerParams,
} from "@/lib/interface/customer-interface";
import type { PaginatedResponse } from "@/lib/interface/pagination-interface";
import type { Login } from "@/lib/interface/login-interface";

import type {
  Payment,
  Merchant,
  Owner,
  Check,
  Provider,
  OverviewPeriod,
} from "@/lib/interface/overview-interface";
async function list<T>(
  url: string,
  signal: AbortSignal,
  params?: OverviewPeriod & { outcome?: string },
) {
  const rows: T[] = [];
  for (let page = 1; ; page++) {
    const { data } = await api.get<PaginatedResponse<T>>(url, {
      signal,
      params: { ...params, page, limit: 100 },
    });
    rows.push(...data.data);
    if (page >= data.pagination.totalPages) return rows;
  }
}

export const ClientHttps = {
  login: async (payload: Login) => {
    return await api.post(ENDPOINTURL.login, payload);
  },
  transactions: (params: OverviewPeriod, signal: AbortSignal) =>
    list<Payment>(ENDPOINTURL.transactions, signal, params),
  reconciliations: (
    params: OverviewPeriod & { outcome?: string },
    signal: AbortSignal,
  ) => list<Check>(ENDPOINTURL.reconciliations, signal, params),
  merchants: (signal: AbortSignal) =>
    list<Merchant>(ENDPOINTURL.merchants, signal),
  users: (signal: AbortSignal) => list<Owner>(ENDPOINTURL.users, signal),
  providers: async (params: OverviewPeriod, signal: AbortSignal) => {
    const { data } = await api.get<{ data: Provider[] }>(
      ENDPOINTURL.providers,
      { signal, params },
    );
    return data.data;
  },
  customer: async (id: string, signal?: AbortSignal) => {
    const { data } = await api.get<{ data: CustomerDetails }>(
      ENDPOINTURL.customer(id),
      { signal },
    );
    return data.data;
  },
  customers: async (
    { page = 1, limit = 20, merchantId, from, to }: CustomerParams = {},
    signal?: AbortSignal,
  ) => {
    const params = new URLSearchParams({
      page: page.toString(),
      limit: limit.toString(),
    });
    if (merchantId) params.append("merchantId", merchantId);
    if (from) params.append("from", from);
    if (to) params.append("to", to);

    const { data } = await api.get<PaginatedResponse<Customer>>(
      ENDPOINTURL.customers,
      { params, signal },
    );
    return data;
  },
};
