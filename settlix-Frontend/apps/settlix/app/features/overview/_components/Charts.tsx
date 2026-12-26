import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
  type ChartConfig,
} from "@/components/ui/chart";
import { Progress } from "@/components/ui/progress";
import type {
  EmptyProps,
  VolumeChartProps,
  ProviderHealthProps,
} from "@/lib/interface/overview-interface";
import {
  VolumeSkeleton,
  ProviderSkeleton,
} from "@/components/ui/OverviewSkeletons";
import { useState } from "react";
import { gatewayName, money, rate } from "@/app/features/overview/metrics";
import { ArrowRight } from "lucide-react";

const palette: Record<string, string> = {
  paystack: "var(--chart-1)",
  flutterwave: "var(--chart-2)",
  monnify: "var(--chart-4)",
};
const color = (name: string) => palette[name] ?? "var(--chart-3)";
const compact = new Intl.NumberFormat("en", {
  notation: "compact",
  maximumFractionDigits: 1,
});
const dateLabel = (date: Date) =>
  date.toLocaleDateString("en-GB", { day: "numeric", month: "short" });
export const panel =
  "rounded-[15px] border border-border bg-card p-5 shadow-panel";
export const action =
  "inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline cursor-pointer";
export function Empty({ failed, children }: EmptyProps) {
  return (
    <div
      className="grid min-h-32 flex-1 place-items-center text-sm text-muted-foreground"
      role="status"
    >
      {failed ? "Data unavailable" : children}
    </div>
  );
}
export function VolumeChart({
  days,
  summary,
  loading,
  failed,
}: VolumeChartProps) {
  const { buckets, gateways } = summary;
  const keys = [...new Set([...Object.keys(palette), ...gateways])];
  const series = keys.map((gateway, index) => ({
    gateway,
    key: "gateway" + index,
  }));
  const config: ChartConfig = Object.fromEntries(
    series.map(({ gateway, key }) => [
      key,
      { label: gatewayName(gateway), color: color(gateway) },
    ]),
  );
  const data = buckets.map((day) => ({
    date: dateLabel(day.date),
    ...Object.fromEntries(
      series.map(({ gateway, key }) => [
        key,
        (day.values.get(gateway) ?? 0) / 100,
      ]),
    ),
  }));
  return (
    <section aria-busy={loading} className={panel + " flex min-w-0 flex-col"}>
      <div className="flex items-center justify-between">
        <h2 className="section-title">Payment volume</h2>
        <span className="text-caption text-muted-foreground">NGN</span>
      </div>
      {loading ? (
        <VolumeSkeleton days={days} />
      ) : !summary.volume ? (
        <Empty failed={failed}>No successful NGN payments in this period</Empty>
      ) : (
        <ChartContainer config={config} className="aspect-auto h-64 w-full">
          <BarChart
            accessibilityLayer
            data={data}
            margin={{ top: 8, right: 6, left: 0, bottom: 4 }}
            maxBarSize={48}
          >
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="date"
              tickLine={false}
              axisLine={false}
              tickMargin={9}
              minTickGap={28}
            />
            <YAxis
              tickFormatter={(value) => compact.format(value)}
              tickLine={false}
              axisLine={false}
              width={42}
            />
            <ChartTooltip
              content={
                <ChartTooltipContent
                  formatter={(value, name) => (
                    <>
                      <span>{config[String(name)]?.label}</span>
                      <strong className="ml-auto tabular-nums">
                        {money(Number(value))}
                      </strong>
                    </>
                  )}
                />
              }
            />
            <ChartLegend
              verticalAlign="top"
              content={
                <ChartLegendContent className="justify-start pb-5 text-caption" />
              }
            />
            {series.map(({ key }) => (
              <Bar
                key={key}
                dataKey={key}
                stackId="volume"
                fill={`var(--color-${key})`}
                radius={2}
                stroke="var(--card)"
                strokeWidth={0.8}
              />
            ))}
          </BarChart>
        </ChartContainer>
      )}
    </section>
  );
}
export function ProviderHealth({
  providers,
  loading,
  failed,
}: ProviderHealthProps) {
  const [details, setDetails] = useState(false);
  return (
    <section aria-busy={loading} className={panel}>
      <div className="flex items-center justify-between">
        <h2 className="section-title">Provider health</h2>
        {providers.length > 0 && (
          <button
            className={action}
            aria-expanded={details}
            onClick={() => setDetails(!details)}
          >
            {details ? "Less" : "Details"} <ArrowRight size={15} />
          </button>
        )}
      </div>
      {loading ? (
        <ProviderSkeleton />
      ) : (
        !providers.length && <Empty failed={failed}>No provider activity</Empty>
      )}
      {providers.map((p) => (
        <div key={p.gateway} className="mt-6">
          <div className="flex items-center justify-between text-sm">
            <strong>{gatewayName(p.gateway)}</strong>
            <span
              className={
                "rounded-[7px] px-2 py-1 text-xs " +
                (!p.attempts
                  ? "bg-muted"
                  : p.failed
                    ? "bg-warning-bg text-warning"
                    : "bg-success-bg text-success")
              }
            >
              {p.attempts ? p.failed + " failed" : "No attempts"}
            </span>
          </div>
          <Progress
            aria-label={gatewayName(p.gateway) + " success rate"}
            value={p.attempts ? (100 * p.successful) / p.attempts : 0}
            className="mt-2.5 h-[7px] bg-track [&_[data-slot=progress-indicator]]:bg-current"
            style={{ color: color(p.gateway) }}
          />
          <div className="mt-2 flex justify-between text-caption text-muted-foreground">
            <span>{rate(p.successful, p.attempts)} success</span>
            <span>{p.attempts.toLocaleString()} attempts</span>
          </div>
          {details && (
            <p className="mt-2 text-caption text-muted-foreground">
              {p.successful} successful · Last attempt{" "}
              {p.lastAttemptAt
                ? new Date(p.lastAttemptAt).toLocaleString()
                : "—"}
            </p>
          )}
        </div>
      ))}
    </section>
  );
}
