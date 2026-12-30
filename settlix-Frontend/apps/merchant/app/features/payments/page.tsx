"use client";

import { useState } from "react";
import PaymentsTable from "./components/PaymentsTable";
import CreateCheckoutSessionModal from "./components/CreateCheckoutSessionModal";
import { useActiveMerchant } from "@/lib/hooks/useActiveMerchant";
import { useMerchantPayments } from "@/lib/hooks/usePayments";
import { useMerchantMe } from "@/lib/hooks/useMerchantManagement";
import { hasMerchantPermission } from "@/lib/permissions";

const pageSize = 20;

export default function PaymentsPage() {
  const { merchantId } = useActiveMerchant();
  const membership = useMerchantMe(merchantId);
  const canCreateCheckoutSession = hasMerchantPermission(
    membership.data?.role,
    "checkoutSessions.create",
  );
  const [page, setPage] = useState(1);
  const [checkoutModalOpen, setCheckoutModalOpen] = useState(false);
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
          <div className="flex flex-wrap gap-2">
            {canCreateCheckoutSession && (
              <button
                type="button"
                onClick={() => setCheckoutModalOpen(true)}
                className="h-9 cursor-pointer rounded-lg bg-primary px-3 text-sm font-semibold text-primary-foreground hover:bg-primary-hover"
              >
                Create checkout session
              </button>
            )}
            <button
              type="button"
              disabled={payments.isFetching}
              onClick={() => void payments.refetch()}
              className="h-9 cursor-pointer rounded-lg border border-border bg-card px-3 text-sm font-medium hover:bg-muted disabled:cursor-wait disabled:opacity-60"
            >
              {payments.isFetching ? "Refreshing…" : "Refresh"}
            </button>
          </div>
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
      {checkoutModalOpen && (
        <CreateCheckoutSessionModal onClose={() => setCheckoutModalOpen(false)} />
      )}
    </div>
  );
}
