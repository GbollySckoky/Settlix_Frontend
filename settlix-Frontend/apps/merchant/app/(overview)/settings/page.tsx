import { Suspense } from "react";
import { SettingsPageSkeleton } from "@/components/ui/SettingsSkeleton";
import SettingsPage from "@/app/features/settings/page";

export default function SettingsRoute() {
  return (
    <Suspense fallback={<SettingsPageSkeleton />}>
      <SettingsPage />
    </Suspense>
  );
}
