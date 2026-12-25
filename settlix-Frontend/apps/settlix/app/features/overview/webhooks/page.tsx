import { Suspense } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import WebhookMonitor from "@/app/features/overview/webhooks/_components/WebhookMonitor";

export default function WebhooksPage() {
  return (
    <div className="space-y-5 px-4 py-6 text-foreground sm:px-6 xl:px-9">
      <Suspense
        fallback={
          <>
            <Skeleton className="h-9 w-40" />
            <Skeleton className="h-24" />
            <Skeleton className="h-80" />
          </>
        }
      >
        <WebhookMonitor />
      </Suspense>
    </div>
  );
}
