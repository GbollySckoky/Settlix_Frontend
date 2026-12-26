import type { Refund, Settlement } from "@/lib/interface/finance-interface";
const styles = {
  processed: "bg-success-bg text-success",
  reported_received: "bg-success-bg text-success",
  discrepancy: "bg-error-bg text-destructive",
  failed: "bg-error-bg text-destructive",
  pending: "bg-warning-bg text-warning",
  submitting: "bg-warning-bg text-warning",
  unknown: "bg-muted text-muted-foreground",
};
export function statusBadge(status: Refund["status"] | Settlement["status"]) {
  return (
    <span
      key="status"
      className={
        "rounded-md px-2 py-1 text-caption font-medium capitalize " +
        styles[status]
      }
    >
      {status.replaceAll("_", " ")}
    </span>
  );
}
