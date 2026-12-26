"use client";
import { Suspense } from "react";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { PrivateRoutes } from "@/lib/constants/route";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import SettlementTable from "@/app/features/overview/finance/_components/SettlementTable";
import RefundTable from "@/app/features/overview/finance/_components/RefundTable";
import useRoleBased from "@/lib/hook/useRoleBased";

function FinanceTabs() {
  const pathname = usePathname();
  const { canAccess } = useRoleBased();
  const canViewSettlements = canAccess("settlements.view");
  const canViewRefunds = canAccess("refunds.view");
  const refunds =
    pathname === PrivateRoutes.refunds ||
    (pathname === PrivateRoutes.finance && !canViewSettlements);
  const tabs = (["settlements", "refunds"] as const).filter((tab) =>
    tab === "settlements" ? canViewSettlements : canViewRefunds,
  );
  const params = new URLSearchParams(useSearchParams().toString());
  params.delete("page");
  const suffix = params.size ? "?" + params : "";
  return (
    <Card className="min-w-0 gap-5 border-border shadow-xs">
      <nav
        aria-label="Finance"
        className="flex gap-6 border-b px-5 text-sm font-medium"
      >
        {tabs.map((tab) => (
          <Link
            key={tab}
            href={PrivateRoutes[tab] + suffix}
            aria-current={(tab === "refunds") === refunds ? "page" : undefined}
            className="border-b-2 border-transparent pb-3 text-muted-foreground capitalize hover:text-primary aria-[current=page]:border-primary aria-[current=page]:text-primary"
          >
            {tab}
          </Link>
        ))}
      </nav>
      {refunds ? (
        <RefundTable />
      ) : canViewSettlements ? (
        <SettlementTable />
      ) : null}
    </Card>
  );
}
export default function FinancePage() {
  return (
    <div className="page-layout">
      <h1 className="page-title">Finance</h1>
      <Suspense fallback={<Skeleton className="h-80" />}>
        <FinanceTabs />
      </Suspense>
    </div>
  );
}
