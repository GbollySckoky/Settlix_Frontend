import type { ReactNode } from "react";
import { Suspense } from "react";
import DashboardShell from "@/app/components/DashboardShell";

export default function OverviewLayout({ children }: { children: ReactNode }) {
  return (
    <Suspense fallback={null}>
      <DashboardShell>{children}</DashboardShell>
    </Suspense>
  );
}
