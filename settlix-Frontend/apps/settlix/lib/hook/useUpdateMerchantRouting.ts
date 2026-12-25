import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { ClientHttps } from "@/lib/clientHtttp";
import { getApiErrorMessage } from "@/lib/api";

export default function useUpdateMerchantRouting() {
  const client = useQueryClient();
  return useMutation({
    mutationKey: ["merchants", "updateRouting"],
    mutationFn: ClientHttps.updateMerchantRouting,
    onSuccess: async (_, { merchantId }) => {
      toast.success("Routing priority updated.");
      await Promise.all([
        client.invalidateQueries({
          queryKey: ["merchants", "routing", merchantId],
        }),
        client.invalidateQueries({ queryKey: ["audit-logs", "list"] }),
      ]);
    },
    onError: (error) => {
      toast.error(
        error instanceof RangeError ? error.message : getApiErrorMessage(error),
      );
    },
  });
}
