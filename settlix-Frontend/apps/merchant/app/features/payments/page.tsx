"use client";

import { useState } from "react";
import PaymentsTable from "./components/PaymentsTable";
import { useActiveMerchant } from "@/lib/hooks/useActiveMerchant";
import { useMerchantPayments } from "@/lib/hooks/usePayments";

const pageSize = 20;

export default function PaymentsPage() {
  const { merchantId } = useActiveMerchant();
  const [page, setPage] = useState(1);
  const payments = useMerchantPayments(page, pageSize);
  const pagination = payments.data?.pagination;

  return (
    <div className="page-layout">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="page-title">Payments</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Review transactions for the selected merchant, newest first.
          </p>
        </div>
        {merchantId && (
          <button
            type="button"
            disabled={payments.isFetching}
            onClick={() => void payments.refetch()}
            className="h-9 cursor-pointer rounded-lg border border-border bg-card px-3 text-sm font-medium hover:bg-muted disabled:cursor-wait disabled:opacity-60"
          >
            {payments.isFetching ? "Refreshing…" : "Refresh"}
          </button>
        )}
      </div>

      {!merchantId ? (
        <section className="rounded-xl border border-border bg-card px-4 py-10 text-center text-sm text-muted-foreground shadow-xs">
          Select a merchant from the sidebar to view its payments.
        </section>
      ) : (
        <PaymentsTable
          data={payments.data?.data}
          page={pagination?.page ?? page}
          totalPages={pagination?.totalPages ?? 1}
          total={pagination?.total ?? 0}
          isPending={payments.isPending}
          isFetching={payments.isFetching}
          error={payments.error}
          onRetry={() => void payments.refetch()}
          onPageChange={setPage}
        />
      )}
    </div>
  );
}
