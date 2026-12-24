"use client";

import { useMemo, useState } from "react";
import {
  TableRow,
  TableCell,
  Table,
  TableHeader,
  TableHead,
  TableBody,
} from "@/components/ui/table";
import { Skeleton } from "@/components/ui/skeleton";
import { MerchantSkeleton } from "@/components/ui/OverviewSkeletons";
import localFont from "next/font/local";
import {
  ArrowRight,
  ArrowRightLeft,
  Download,
  Landmark,
  LayoutGrid,
  ClipboardCheck,
} from "lucide-react";
import useOverview from "@/lib/hook/useOverview";
import {
  columns,
  download,
  money,
  rate,
  summarize,
} from "@/app/features/overview/metrics";
import {
  action,
  Empty,
  panel,
  ProviderHealth,
  VolumeChart,
} from "@/app/features/overview/_components/Charts";

const geist = localFont({ src: "../../fonts/GeistVF.woff", weight: "100 900" });
export default function OverviewPage() {
  const [days, setDays] = useState(30);
  const [all, setAll] = useState(false);
  const [review, setReview] = useState(false);
  const { range, providers, checks, users, merchants, errors } =
    useOverview(days);
  const summary = useMemo(
    () =>
      summarize(
        range.data?.dates ?? [],
        range.data?.payments ?? [],
        checks.data ?? [],
        merchants.data ?? [],
        users.data ?? [],
      ),
    [range.data, checks.data, merchants.data, users.data],
  );
  const rows = review
    ? summary.rows.filter((row) => row.unmatched)
    : summary.rows;
  const cards = [
    {
      title: "Successful volume",
      loading: range.isPending,
      value: range.data && money(summary.volume),
      icon: ArrowRightLeft,
      note: "Across all providers",
    },
    {
      title: "Total payments",
      loading: range.isPending,
      value: range.data && summary.total.toLocaleString(),
      icon: LayoutGrid,
      note: summary.total
        ? rate(summary.successful, summary.total) + " successful"
        : "NGN payments",
    },
    {
      title: "Active merchants",
      loading: merchants.isPending || users.isPending,
      value: merchants.data && summary.active.toLocaleString(),
      icon: Landmark,
      note: users.data
        ? users.data.length.toLocaleString() + " registered users"
        : "Currently active",
    },
    {
      title: "Unmatched",
      loading: checks.isPending,
      value: checks.data && summary.unmatched.toLocaleString(),
      icon: ClipboardCheck,
      note: checks.data
        ? money(summary.review) + " to review"
        : "Reconciliation mismatches",
    },
  ];
  const pending =
    merchants.isPending ||
    range.isPending ||
    checks.isPending ||
    users.isPending;
  return (
    <div
      className={
        geist.className +
        " space-y-5 bg-(--background) px-4 py-6 text-(--text-primary) sm:px-6 xl:px-9"
      }
    >
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-[27px] leading-tight font-bold tracking-[-0.04em]">
          Platform overview
        </h1>
        <div className="flex gap-2.5 text-sm font-medium">
          <select
            aria-label="Reporting period"
            className="h-[38px] cursor-pointer rounded-[9px] border border-[#dfe3ef] bg-white px-2"
            value={days}
            onChange={(e) => {
              setDays(Number(e.target.value));
              setAll(false);
              setReview(false);
            }}
          >
            {[7, 30, 90].map((n) => (
              <option key={n} value={n}>
                Last {n} days
              </option>
            ))}
          </select>
          <button
            className="flex h-[38px] cursor-pointer items-center gap-2 rounded-[9px] bg-(--primary) px-3.5 text-white hover:bg-(--sidebar-hover) disabled:cursor-default disabled:opacity-60"
            disabled={
              !rows.length ||
              pending ||
              !checks.data ||
              !range.data ||
              !users.data
            }
            onClick={() => download(rows, days)}
          >
            <Download size={17} />
            Export CSV
          </button>
        </div>
      </div>
      {errors.length > 0 && (
        <div
          role="alert"
          className="flex justify-between rounded-lg bg-(--warning-bg) p-3 text-sm text-(--warning)"
        >
          Some overview data could not load.
          <button
            className="cursor-pointer font-semibold underline"
            onClick={() => errors.forEach((q) => void q.refetch())}
          >
            Retry
          </button>
        </div>
      )}
      <div className="grid gap-4 min-[480px]:grid-cols-2 xl:grid-cols-4">
        {cards.map(({ title, value, icon: Icon, note, loading }) => (
          <section aria-busy={loading} key={title} className={panel}>
            <div className="flex items-center justify-between gap-2 text-sm font-medium text-(--text-secondary)">
              {title}
              <span className="grid size-[33px] shrink-0 place-items-center rounded-[7px] bg-[#f0edff] text-(--primary)">
                <Icon size={17} />
              </span>
            </div>
            {loading ? (
              <>
                <Skeleton className="my-3 h-8 w-3/5" />
                <Skeleton className="h-4 w-2/5" />
              </>
            ) : (
              <>
                <p className="my-3 text-[25px] leading-8 font-bold tracking-tight wrap-anywhere">
                  {value ?? "—"}
                </p>
                {title === "Unmatched" && summary.unmatched > 0 ? (
                  <a
                    href="#merchant-activity"
                    className="inline-flex items-center gap-1 text-xs text-(--text-secondary) hover:text-(--primary)"
                    onClick={() => {
                      setReview(true);
                      setAll(true);
                    }}
                  >
                    {note}
                    <ArrowRight size={13} />
                  </a>
                ) : (
                  <p className="text-xs text-(--text-secondary)">{note}</p>
                )}
              </>
            )}
          </section>
        ))}
      </div>
      <div className="grid gap-4 lg:grid-cols-[minmax(0,1.8fr)_minmax(280px,1fr)]">
        <VolumeChart
          days={days}
          summary={summary}
          loading={range.isPending}
          failed={range.isError}
        />
        <ProviderHealth
          providers={providers.data ?? []}
          loading={providers.isPending}
          failed={providers.isError}
        />
      </div>
      <section
        aria-busy={pending}
        id="merchant-activity"
        className={panel + " scroll-mt-6"}
      >
        <div className="mb-4 flex items-center justify-between gap-3">
          <h2 className="font-bold">
            {review ? "Merchants with unmatched payments" : "Merchant activity"}
          </h2>
          {!pending && (review || rows.length > 5) && (
            <button
              className={action}
              onClick={() => {
                setAll(review || !all);
                setReview(false);
              }}
            >
              {all && !review ? "Show less" : "View all"}
              <ArrowRight size={15} />
            </button>
          )}
        </div>
        <div className="-mx-2.5">
          <Table className="w-full text-left text-[13px] whitespace-nowrap">
            <TableHeader className="bg-[#f8f9fc] text-(--text-secondary)">
              <TableRow>
                {columns.map((c) => (
                  <TableHead
                    key={c}
                    scope="col"
                    className="px-3 py-3 font-medium"
                  >
                    {c}
                  </TableHead>
                ))}
              </TableRow>
            </TableHeader>
            <TableBody>
              {pending ? (
                <MerchantSkeleton />
              ) : (
                rows.slice(0, all ? rows.length : 5).map((r) => (
                  <TableRow
                    key={r.id}
                    className="border-t border-(--border) text-(--text-secondary) hover:bg-slate-50"
                  >
                    <TableHead
                      scope="row"
                      className="flex items-center gap-3 px-3 py-3.5 font-medium text-(--primary)"
                    >
                      <span className="grid size-8 place-items-center rounded-full bg-[#ebe7ff] font-bold uppercase">
                        {r.name[0]}
                      </span>
                      {r.name}
                    </TableHead>
                    <TableCell
                      className="px-3 text-(--text-primary)"
                      title={r.id}
                    >
                      <span className="block max-w-32 truncate">{r.id}</span>
                    </TableCell>
                    <TableCell className="px-3">{r.owner}</TableCell>
                    <TableCell className="px-3">
                      {range.data ? r.payments : "—"}
                    </TableCell>
                    <TableCell className="px-3">
                      {range.data ? money(r.volume / 100) : "—"}
                    </TableCell>
                    <TableCell className="px-3">
                      {rate(r.successful, r.payments)}
                    </TableCell>
                    <TableCell className="px-3">
                      {checks.data ? r.unmatched : "—"}
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
          {!pending && !rows.length && (
            <Empty failed={merchants.isError}>No merchants to display</Empty>
          )}
        </div>
      </section>
    </div>
  );
}
