import Link from "next/link";
import { Skeleton } from "@/components/ui/skeleton";
import { PrivateRoutes } from "@/lib/constants/route";
import {
  webhookStates,
  type WebhookStatesProps,
} from "@/lib/interface/webhook-interface";
import { cn } from "@/lib/utils";

export default function WebhookStates({ state, counts }: WebhookStatesProps) {
  return (
    <nav
      aria-label="Webhook states"
      className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5"
    >
      {webhookStates.map((key) => (
        <Link
          key={key}
          href={PrivateRoutes.webhooks + "?state=" + key}
          aria-current={key === state ? "page" : undefined}
          className={cn(
            "rounded-xl border bg-card px-4 py-3 shadow-xs transition-colors hover:border-primary",
            key === state
              ? "border-primary bg-accent text-primary"
              : "border-border",
          )}
        >
          <span className="text-sm font-medium capitalize">{key}</span>
          {counts ? (
            <strong className="mt-1 block text-2xl tabular-nums">
              {counts[key]?.toLocaleString() ?? "—"}
            </strong>
          ) : (
            <Skeleton className="mt-1 h-8 w-16" />
          )}
        </Link>
      ))}
    </nav>
  );
}
