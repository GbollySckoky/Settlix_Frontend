import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { ClientHttps } from "@/lib/clientHtttp";
import { getApiErrorMessage } from "@/lib/api";

export default function useMerchantStatus(
  action: "suspendMerchant" | "reactivateMerchant",
) {
  const client = useQueryClient();
  return useMutation({
    mutationKey: ["merchants", action],
    mutationFn: ClientHttps[action],
    onSuccess: async (merchant, id) => {
      client.setQueryData(["merchants", "detail", id], merchant);
      toast.success(
        action === "suspendMerchant"
          ? "Merchant suspended."
          : "Merchant reactivated.",
      );
      await Promise.all([
        client.invalidateQueries({ queryKey: ["merchants", "list"] }),
        client.invalidateQueries({ queryKey: ["overview", "merchants"] }),
        client.invalidateQueries({ queryKey: ["audit-logs", "list"] }),
      ]);
    },
    onError: (error) => {
      toast.error(getApiErrorMessage(error));
    },
  });
}
