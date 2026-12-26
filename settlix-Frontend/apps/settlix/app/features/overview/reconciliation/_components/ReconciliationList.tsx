"use client";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Card } from "@/components/ui/card";
import { PrivateRoutes } from "@/lib/constants/route";
import { outcomes } from "@/lib/interface/reconciliation-interface";
import RecordFilters from "@/app/features/overview/_components/RecordFilters";
import Checks from "@/app/features/overview/reconciliation/_components/Checks";
import UnreconciledPayments from "@/app/features/overview/reconciliation/_components/UnreconciledPayments";

export default function ReconciliationList() {
  const search = useSearchParams();
  const missing = search.get("view") === "unchecked";
  const route = PrivateRoutes.reconciliation;
  const params = new URLSearchParams(search.toString());
  params.delete("page");
  params.delete("outcome");
  params.delete("view");
  const checksUrl = route + (params.size ? "?" + params : "");
  params.set("view", "unchecked");
  const active = "border-b-2 border-primary py-3 text-primary";
  return (
    <Card className="gap-5 border-border pt-1 shadow-xs">
      <nav
        className="flex gap-6 border-b border-border px-5 text-sm font-medium text-muted-foreground"
        aria-label="Reconciliation views"
      >
        <Link
          href={checksUrl}
          aria-current={!missing ? "page" : undefined}
          className={!missing ? active : "py-3"}
        >
          Recorded checks
        </Link>
        <Link
          href={route + "?" + params}
          aria-current={missing ? "page" : undefined}
          className={missing ? active : "py-3"}
        >
          Unchecked payments
        </Link>
      </nav>
      <RecordFilters
        route={route}
        resetRoute={missing ? route + "?view=unchecked" : route}
      >
        {missing ? (
          <input name="view" type="hidden" value="unchecked" />
        ) : (
          <label>
            Outcome
            <select
              name="outcome"
              defaultValue={search.get("outcome") ?? ""}
              className="mt-1.5 block h-10 rounded-lg border border-input bg-card px-3 text-sm font-normal text-foreground capitalize"
            >
              <option value="">All outcomes</option>
              {outcomes.map((value) => (
                <option key={value} value={value}>
                  {value.replaceAll("_", " ")}
                </option>
              ))}
            </select>
          </label>
        )}
      </RecordFilters>
      {missing ? <UnreconciledPayments /> : <Checks />}
    </Card>
  );
}
