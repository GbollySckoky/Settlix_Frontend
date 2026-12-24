import { Suspense, type ReactNode } from "react";
import DashboardShell from "@/app/component/DashboardShell";

export default function OverviewLayout({ children }: { children: ReactNode }) {
  return (
    <Suspense fallback={null}>
      <DashboardShell>{children}</DashboardShell>
    </Suspense>
  );
}
