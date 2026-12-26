import { Card } from "@/components/ui/card";
import { RecordTable } from "@/app/features/overview/_components/RecordView";
import { gatewayName } from "@/app/features/overview/metrics";
import useMerchantRouting from "@/lib/hook/useMerchantRouting";
import useUpdateMerchantRouting from "@/lib/hook/useUpdateMerchantRouting";
import useRoleBased from "@/lib/hook/useRoleBased";
import type { RoutingProps } from "@/lib/interface/provider-interface";

export default function MerchantRouting({ merchantId }: RoutingProps) {
  const { data, isPending, error, refetch } = useMerchantRouting(merchantId);
  const update = useUpdateMerchantRouting();
  const { canAccess } = useRoleBased();
  const canUpdate = canAccess("merchantRouting.update");
  return (
    <Card className="border-border shadow-xs">
      <div className="space-y-1 px-5">
        <h2 className="section-title">Merchant routing</h2>
        <p className="text-sm text-muted-foreground">
          Automatic checkout tries lower priorities first. Changes apply to this
          merchant only.
        </p>
      </div>
      <RecordTable
        loading={isPending}
        error={error}
        retry={() => void refetch()}
        columns={["Provider", "Active", "Verified", "Priority"]}
        rows={(data ?? []).map((p) => ({
          id: p.id,
          cells: [
            gatewayName(p.provider),
            p.isActive ? "Yes" : "No",
            p.isVerified ? "Yes" : "No",
            canUpdate ? (
              <form
                key={p.id + "-" + p.priority}
                className="flex items-center gap-3"
                onSubmit={(e) => {
                  e.preventDefault();
                  const priority = Number(
                    new FormData(e.currentTarget).get("priority"),
                  );
                  if (priority !== p.priority && !update.isPending)
                    update.mutate({ merchantId, providerId: p.id, priority });
                }}
              >
                <input
                  className="w-24 rounded-lg border border-border px-3 py-2"
                  type="number"
                  name="priority"
                  required
                  min={1}
                  max={1000}
                  defaultValue={p.priority}
                  aria-label={p.provider + " routing priority"}
                />
                <button
                  className="cursor-pointer rounded-lg bg-primary px-3 py-2 text-xs font-medium text-primary-foreground disabled:opacity-60"
                  disabled={update.isPending}
                >
                  {update.isPending && update.variables.providerId === p.id
                    ? "Saving…"
                    : "Save"}
                </button>
              </form>
            ) : (
              p.priority
            ),
          ],
        }))}
      />
    </Card>
  );
}
