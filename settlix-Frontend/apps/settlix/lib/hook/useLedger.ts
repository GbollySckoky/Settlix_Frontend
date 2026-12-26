import { useQuery } from "@tanstack/react-query";
import { ClientHttps } from "@/lib/clientHtttp";
import type { LedgerView } from "@/lib/interface/ledger-interface";
import type { RecordParams } from "@/lib/interface/pagination-interface";

export default function useLedger(view: LedgerView, filters: RecordParams) {
  return useQuery({
    queryKey: ["ledger", view, filters],
    retry: false,
    staleTime: 30000,
    queryFn: async ({ signal }) => {
      switch (view) {
        case "accounts":
          return {
            view,
            ...(await ClientHttps.ledgerAccounts(filters, signal)),
          } as const;
        case "entries":
          return {
            view,
            ...(await ClientHttps.ledgerEntries(filters, signal)),
          } as const;
        case "journals":
          return {
            view,
            ...(await ClientHttps.ledgerJournals(filters, signal)),
          } as const;
      }
    },
  });
}
