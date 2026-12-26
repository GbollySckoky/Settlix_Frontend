"use client";
import Link from "next/link";
import { Card } from "@/components/ui/card";
import { PrivateRoutes } from "@/lib/constants/route";
import useLedger from "@/lib/hook/useLedger";
import useRecordFilters from "@/lib/hook/useRecordFilters";
import RecordFilters from "@/app/features/overview/_components/RecordFilters";
import RecordPagination from "@/app/features/overview/_components/RecordPagination";
import {
  RecordTable,
  dateTime,
} from "@/app/features/overview/_components/RecordView";

const route = PrivateRoutes.ledger;
const views = ["accounts", "entries", "journals"] as const;
const columns = {
  accounts: [
    "Account",
    "Code",
    "Type",
    "Currency",
    "Status",
    "Merchant ID",
    "Created",
    "Account ID",
    "Merchant provider ID",
  ],
  entries: [
    "Created",
    "Direction",
    "Amount",
    "Description",
    "Account ID",
    "Journal ID",
    "Merchant ID",
    "Entry ID",
  ],
  journals: [
    "Reference",
    "Type",
    "Currency",
    "Description",
    "Created",
    "Payment ID",
    "Merchant ID",
    "Journal ID",
  ],
};
export default function LedgerList() {
  const { filters, query, onPageChange } = useRecordFilters(route);
  const params = new URLSearchParams(query);
  const view = views.find((key) => key === params.get("view")) ?? "accounts";
  const { data, isPending, error, refetch } = useLedger(view, filters);
  function href(key: string) {
    const next = new URLSearchParams(params);
    next.delete("page");
    next.set("view", key);
    return route + "?" + next;
  }
  const rows =
    data?.view === "accounts"
      ? data.data.map((a) => ({
          id: a.id,
          cells: [
            a.name,
            a.code,
            a.type,
            a.currency,
            <span
              key="status"
              className={a.isActive ? "text-success" : "text-muted-foreground"}
            >
              {a.isActive ? "Active" : "Inactive"}
            </span>,
            a.merchantId,
            dateTime(a.createdAt),
            a.id,
            a.merchantProviderId ?? "—",
          ],
        }))
      : data?.view === "entries"
        ? data.data.map((e) => ({
            id: e.id,
            cells: [
              dateTime(e.createdAt),
              e.direction,
              <span key="amount" className="font-medium tabular-nums">
                {e.amount}
              </span>,
              e.description ?? "—",
              e.ledgerAccountId,
              e.journalEntryId,
              e.merchantId,
              e.id,
            ],
          }))
        : (data?.data.map((j) => ({
            id: j.id,
            cells: [
              j.reference,
              j.type,
              j.currency,
              j.description,
              dateTime(j.createdAt),
              j.paymentId ?? "—",
              j.merchantId,
              j.id,
            ],
          })) ?? []);
  return (
    <Card className="min-w-0 gap-5 border-border shadow-xs">
      <nav
        aria-label="Ledger views"
        className="flex gap-5 border-b px-5 text-sm font-medium"
      >
        {views.map((key) => (
          <Link
            key={key}
            href={href(key)}
            aria-current={view === key ? "page" : undefined}
            className="border-b-2 border-transparent pb-3 capitalize text-muted-foreground hover:text-primary aria-[current=page]:border-primary aria-[current=page]:text-primary"
          >
            {key}
          </Link>
        ))}
      </nav>
      <RecordFilters route={route} resetRoute={route + "?view=" + view}>
        <input type="hidden" name="view" value={view} />
      </RecordFilters>
      <RecordTable
        columns={columns[view]}
        rows={rows}
        loading={isPending}
        error={error}
        retry={() => void refetch()}
      />
      {data && !error && (
        <RecordPagination
          {...data.pagination}
          label={view}
          onPageChange={onPageChange}
        />
      )}
    </Card>
  );
}
