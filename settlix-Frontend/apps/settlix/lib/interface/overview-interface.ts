import type { Provider } from "@/lib/interface/provider-interface";
export type { Provider } from "@/lib/interface/provider-interface";
export type { Payment } from "@/lib/interface/payment-interface";
export type Check = {
  merchantId: string;
  expectedAmount: string;
  expectedCurrency: string;
};
export type Owner = { id: string; firstName: string; lastName: string };
export interface OverviewPeriod {
  from: string;
  to: string;
}
export interface Summary {
  buckets: { date: Date; values: Map<string, number>; total: number }[];
  gateways: string[];
  volume: number;
  successful: number;
  unmatched: number;
  review: number;
  total: number;
  active: number;
  rows: {
    id: string;
    name: string;
    owner: string;
    payments: number;
    successful: number;
    volume: number;
    unmatched: number;
  }[];
}
export interface EmptyProps {
  failed: boolean;
  children: string;
}
export interface PeriodProps {
  days: number;
}
export interface VolumeChartProps extends PeriodProps {
  summary: Summary;
  loading: boolean;
  failed: boolean;
}
export interface ProviderHealthProps {
  providers: Provider[];
  loading: boolean;
  failed: boolean;
}

export interface PlatformAnalytics {
  users: number;
  merchants: number;
  transactions: number;
  successfulPayments: number;
  failedPayments: number;
}
export interface PaymentAnalytics {
  currency: string;
  transactions: number;
  successful: number;
  failed: number;
  pending: number;
  grossVolume: string;
  customers: number;
}
export interface AnalyticsProps extends PeriodProps {
  totals: import("@tanstack/react-query").UseQueryResult<PlatformAnalytics>;
  payments: import("@tanstack/react-query").UseQueryResult<PaymentAnalytics[]>;
}
