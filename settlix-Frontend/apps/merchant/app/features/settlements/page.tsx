"use client";

import { useState } from "react";
import { SettlementPageSkeleton } from "@/components/ui/SettlementSkeletons";
import { useActiveMerchant } from "@/lib/hooks/useActiveMerchant";
import { useMerchantMe } from "@/lib/hooks/useMerchantManagement";
import {
  useCreateSettlement,
  useSettlements,
} from "@/lib/hooks/useSettlements";
import type { MerchantMemberRole } from "@/lib/interfaces/merchant-interface";
import CreateSettlementForm from "./components/CreateSettlementForm";
import SettlementTable from "./components/SettlementTable";

const pageSize = 20;
const roles: MerchantMemberRole[] = [
  "OWNER",
  "ADMIN",
  "DEVELOPER",
  "FINANCE",
  "VIEWER",
];

export default function SettlementsPage() {
  const { merchantId } = useActiveMerchant();
  const [page, setPage] = useState(1);
  const settlements = useSettlements(page, pageSize);
  const me = useMerchantMe(merchantId);
  const createSettlement = useCreateSettlement();
  const memberRole = me.data
    ? typeof me.data.role === "number"
      ? roles[me.data.role]
      : me.data.role
    : undefined;
  const canCreateSettlement =
    memberRole === "OWNER" || memberRole === "FINANCE";

  if (merchantId && settlements.isPending) return <SettlementPageSkeleton />;

  return (
    <div className="page-layout">
      <div>
        <h1 className="page-title">Settlements</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Track expected and merchant reported settlement receipts.
        </p>
      </div>
      {!merchantId ? (
        <section className="rounded-xl border border-border bg-card px-4 py-10 text-center text-sm text-muted-foreground shadow-xs">
          Select a merchant from the sidebar to view its settlements.
        </section>
      ) : (
        <>
          {canCreateSettlement && (
            <CreateSettlementForm
              isPending={createSettlement.isPending}
              onCreate={(payload) => createSettlement.mutateAsync(payload)}
            />
          )}
          <SettlementTable
            data={settlements.data}
            isPending={settlements.isPending}
            isFetching={settlements.isFetching}
            error={settlements.error}
            page={page}
            onRetry={() => void settlements.refetch()}
            onPageChange={setPage}
          />
        </>
      )}
    </div>
  );
}
