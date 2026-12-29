"use client";

import { useState, type FormEvent } from "react";
import ProviderTable from "./components/ProviderTable";
import MerchantRoutingTable from "./components/MerchantRoutingTable";
import { ProviderPageSkeleton } from "@/components/ui/ProviderSkeletons";
import { getApiErrorMessage } from "@/lib/api";
import { useActiveMerchant } from "@/lib/hooks/useActiveMerchant";
import { useMerchantMe } from "@/lib/hooks/useMerchantManagement";
import {
  useMerchantRouting,
  useProviders,
  useRegisterProvider,
  useUpdateMerchantRouting,
  useUpdateProviderStatus,
  useVerifyMerchantProvider,
} from "@/lib/hooks/useProviders";
import type { MerchantMemberRole } from "@/lib/interfaces/merchant-interface";
import { hasMerchantPermission } from "@/lib/permissions";

const providerOptions = ["paystack", "flutterwave", "monnify"];
const roles: MerchantMemberRole[] = [
  "OWNER",
  "ADMIN",
  "DEVELOPER",
  "FINANCE",
  "VIEWER",
];

function displayName(value: string) {
  return value.charAt(0).toUpperCase() + value.slice(1).toLowerCase();
}

export default function ProvidersPage() {
  const { merchantId } = useActiveMerchant();
  const providers = useProviders();
  const routing = useMerchantRouting();
  const me = useMerchantMe(merchantId);
  const registerProvider = useRegisterProvider();
  const updateProviderStatus = useUpdateProviderStatus();
  const verifyProvider = useVerifyMerchantProvider();
  const updateRouting = useUpdateMerchantRouting();
  const [provider, setProvider] = useState("");
  const [activeTable, setActiveTable] = useState<"providers" | "routing">(
    "providers",
  );
  const memberRole = me.data
    ? typeof me.data.role === "number"
      ? roles[me.data.role]
      : me.data.role
    : undefined;
  const canManageProviders = hasMerchantPermission(memberRole, "providers.manage");
  const canUpdateRouting = canManageProviders;
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = {
      provider: provider,
    };
    registerProvider.mutate(data);
  }

  if (providers.isPending && merchantId) return <ProviderPageSkeleton />;

  return (
    <div className="page-layout">
      <div>
        <h1 className="page-title">Providers</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Register and manage payment gateways for the selected merchant.
        </p>
      </div>

      {!merchantId ? (
        <section className="rounded-xl border border-border bg-card px-4 py-10 text-center text-sm text-muted-foreground shadow-xs">
          Select a merchant from the sidebar to manage its providers.
        </section>
      ) : (
        <>
          {canManageProviders && <section className="rounded-xl border border-border bg-card p-4 shadow-xs">
            <h2 className="font-semibold">Register a payment provider</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              New providers are registered as inactive.
            </p>
            <form onSubmit={submit} className="mt-4 flex flex-wrap gap-3">
              <select
                aria-label="Payment provider"
                required
                value={provider}
                onChange={(event) => setProvider(event.target.value)}
                className="h-10 min-w-52 rounded-lg border border-input bg-background px-3 text-sm outline-none focus:border-primary focus:ring-3 focus:ring-ring/10"
              >
                <option value="" disabled>
                  Select a provider
                </option>
                {providerOptions.map((item) => (
                  <option key={item} value={item}>
                    {displayName(item)}
                  </option>
                ))}
              </select>
              <button
                type="submit"
                disabled={registerProvider.isPending}
                className="h-10 cursor-pointer rounded-lg bg-primary px-4 text-sm font-semibold text-primary-foreground hover:bg-primary-hover disabled:cursor-wait disabled:opacity-60"
              >
                {registerProvider.isPending
                  ? "Registering…"
                  : "Register provider"}
              </button>
            </form>
            {registerProvider.error && (
              <p role="alert" className="mt-3 text-sm text-destructive">
                {getApiErrorMessage(registerProvider.error)}
              </p>
            )}
          </section>}

          <section className="overflow-hidden rounded-xl border border-border bg-card shadow-xs">
            <div
              aria-label="Provider management views"
              className="flex gap-6 border-b border-border px-4 sm:px-5"
              role="tablist"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeTable === "providers"}
                onClick={() => setActiveTable("providers")}
                className={`border-b-2 px-1 py-4 text-sm font-semibold ${activeTable === "providers" ? "border-primary text-primary" : "border-transparent text-muted-foreground hover:text-foreground"}`}
              >
                Providers
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTable === "routing"}
                onClick={() => setActiveTable("routing")}
                className={`border-b-2 px-1 py-4 text-sm font-semibold ${activeTable === "routing" ? "border-primary text-primary" : "border-transparent text-muted-foreground hover:text-foreground"}`}
              >
                Routing
              </button>
            </div>
            {activeTable === "providers" ? (
              <ProviderTable
                data={providers.data}
                isPending={providers.isPending}
                error={providers.error}
                pendingId={
                  updateProviderStatus.isPending
                    ? updateProviderStatus.variables?.id
                    : undefined
                }
                verifyingId={
                  verifyProvider.isPending
                    ? verifyProvider.variables?.id
                    : undefined
                }
                canVerify={canManageProviders}
                canManage={canManageProviders}
                onRetry={() => void providers.refetch()}
                onToggle={(item) =>
                  updateProviderStatus.mutate({
                    id: item.id,
                    isActive: !item.isActive,
                  })
                }
                onVerify={(item) => verifyProvider.mutate({ id: item.id })}
              />
            ) : (
              <MerchantRoutingTable
                data={routing.data}
                isPending={routing.isPending}
                error={routing.error}
                canUpdate={canUpdateRouting}
                updatingProviderId={
                  updateRouting.isPending
                    ? updateRouting.variables?.providerId
                    : undefined
                }
                onRetry={() => void routing.refetch()}
                onUpdate={(providerId, priority) =>
                  updateRouting.mutate({ providerId, priority })
                }
              />
            )}
          </section>
        </>
      )}
    </div>
  );
}
