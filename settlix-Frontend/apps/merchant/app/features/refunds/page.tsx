"use client";

import { useState } from "react";
import { RefundPageSkeleton } from "@/components/ui/RefundSkeletons";
import { useActiveMerchant } from "@/lib/hooks/useActiveMerchant";
import { useMerchantMe } from "@/lib/hooks/useMerchantManagement";
import { useCreateRefund, useRefunds } from "@/lib/hooks/useRefunds";
import type { MerchantMemberRole } from "@/lib/interfaces/merchant-interface";
import CreateRefundForm from "./components/CreateRefundForm";
import RefundTable from "./components/RefundTable";

const pageSize = 20;
const roles: MerchantMemberRole[] = [
  "OWNER",
  "ADMIN",
  "DEVELOPER",
  "FINANCE",
  "VIEWER",
];

export default function RefundsPage() {
  const { merchantId } = useActiveMerchant();
  const [page, setPage] = useState(1);
  const refunds = useRefunds(page, pageSize);
  const me = useMerchantMe(merchantId);
  const createRefund = useCreateRefund();
  const memberRole = me.data
    ? typeof me.data.role === "number"
      ? roles[me.data.role]
      : me.data.role
    : undefined;
  const canRequestRefund = memberRole === "OWNER";

  if (merchantId && refunds.isPending) return <RefundPageSkeleton />;

  return (
    <div className="page-layout">
      <div>
        <h1 className="page-title">Refunds</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Review refund requests and their status with the original payment
          gateway.
        </p>
      </div>
      {!merchantId ? (
        <section className="rounded-xl border border-border bg-card px-4 py-10 text-center text-sm text-muted-foreground shadow-xs">
          Select a merchant from the sidebar to view its refunds.
        </section>
      ) : (
        <>
          {canRequestRefund && (
            <CreateRefundForm
              isPending={createRefund.isPending}
              onCreate={(payload) => createRefund.mutateAsync(payload)}
            />
          )}
          <RefundTable
            data={refunds.data}
            isPending={refunds.isPending}
            isFetching={refunds.isFetching}
            error={refunds.error}
            page={page}
            onRetry={() => void refunds.refetch()}
            onPageChange={setPage}
          />
        </>
      )}
    </div>
  );
}
