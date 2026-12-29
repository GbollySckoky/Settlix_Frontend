import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { getApiErrorMessage } from "@/lib/api";
import { ClientHttps } from "@/lib/clientHttps";
import { useActiveMerchant } from "@/lib/hooks/useActiveMerchant";
import type {
  CreateLedgerAccountRequest,
  LedgerAccount,
  LedgerEntry,
  LedgerFilters,
  LedgerJournal,
  LedgerView,
} from "@/lib/interfaces/merchant-interface";

export function useLedger(view: LedgerView, filters: LedgerFilters = {}) {
  const { merchantId } = useActiveMerchant();
  return useQuery({
    queryKey: ["merchants", "ledger", merchantId, view, filters],
    queryFn: async ({ signal }) => {
      switch (view) {
        case "accounts":
          return { view, ...(await ClientHttps.ledgerAccounts(merchantId, filters, signal)) } as const;
        case "entries":
          return { view, ...(await ClientHttps.ledgerEntries(merchantId, filters, signal)) } as const;
        case "journals":
          return { view, ...(await ClientHttps.ledgerJournals(merchantId, filters, signal)) } as const;
      }
    },
    enabled: Boolean(merchantId),
    retry: false,
  });
}

export type LedgerData =
  | { view: "accounts"; data: LedgerAccount[]; pagination: { page: number; limit: number; total: number; totalPages: number } }
  | { view: "entries"; data: LedgerEntry[]; pagination: { page: number; limit: number; total: number; totalPages: number } }
  | { view: "journals"; data: LedgerJournal[]; pagination: { page: number; limit: number; total: number; totalPages: number } };

export function useCreateLedgerAccount() {
  const { merchantId } = useActiveMerchant();
  const queryClient = useQueryClient();
  return useMutation({
    mutationKey: ["merchants", "ledger", "create-account", merchantId],
    mutationFn: (payload: CreateLedgerAccountRequest) =>
      ClientHttps.createLedgerAccount(merchantId, payload),
    retry: false,
    onSuccess: async (response) => {
      toast.success(response.message || "Ledger account created.");
      await queryClient.invalidateQueries({
        queryKey: ["merchants", "ledger", merchantId, "accounts"],
      });
    },
    onError: (error) => toast.error(getApiErrorMessage(error)),
  });
}
