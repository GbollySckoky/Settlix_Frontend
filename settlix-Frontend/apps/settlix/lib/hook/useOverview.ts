import { useQuery } from "@tanstack/react-query";
import { ClientHttps } from "@/lib/clientHtttp";
function period(length: number, now = new Date()) {
  const dates = Array.from(
    { length },
    (_, i) =>
      new Date(
        now.getFullYear(),
        now.getMonth(),
        now.getDate() - length + 1 + i,
      ),
  );
  return {
    dates,
    params: { from: dates[0]!.toISOString(), to: now.toISOString() },
  };
}
const options = { staleTime: 60000, retry: false };
export default function useOverview(days: number) {
  const analytics = useQuery({
    ...options,
    queryKey: ["overview", "analytics"],
    queryFn: ({ signal }) => ClientHttps.analytics(signal),
  });
  const paymentAnalytics = useQuery({
    ...options,
    queryKey: ["overview", "paymentAnalytics", days],
    queryFn: ({ signal }) =>
      ClientHttps.paymentAnalytics(period(days).params, signal),
  });
  const range = useQuery({
    ...options,
    queryKey: ["overview", "payments", days],
    queryFn: async ({ signal }) => {
      const { dates, params } = period(days);
      return {
        dates,
        payments: await ClientHttps.allTransactions(params, signal),
      };
    },
  });
  const checks = useQuery({
    ...options,
    queryKey: ["overview", "checks", days],
    queryFn: ({ signal }) =>
      ClientHttps.allReconciliations(
        {
          ...period(days).params,
          outcome: "mismatch",
        },
        signal,
      ),
  });
  const merchants = useQuery({
    ...options,
    queryKey: ["overview", "merchants"],
    queryFn: ({ signal }) => ClientHttps.allMerchants(signal),
  });
  const users = useQuery({
    ...options,
    queryKey: ["overview", "users"],
    queryFn: ({ signal }) => ClientHttps.users(signal),
  });
  const providers = useQuery({
    ...options,
    queryKey: ["overview", "providers", days],
    queryFn: ({ signal }) => ClientHttps.providers(period(days).params, signal),
  });
  const queries = [
    analytics,
    paymentAnalytics,
    range,
    checks,
    merchants,
    users,
    providers,
  ];
  return {
    analytics,
    paymentAnalytics,
    failed: queries.every((q) => q.isError),
    range,
    checks,
    merchants,
    users,
    providers,
    errors: queries.filter((q) => q.isError),
  };
}
