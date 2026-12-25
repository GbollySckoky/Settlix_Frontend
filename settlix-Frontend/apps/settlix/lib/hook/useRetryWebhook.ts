import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { ClientHttps } from "@/lib/clientHtttp";
import { getApiErrorMessage } from "@/lib/api";

export default function useRetryWebhook() {
  const client = useQueryClient();
  return useMutation({
    mutationKey: ["webhooks", "retry"],
    mutationFn: ClientHttps.retryWebhook,
    retry: false,
    onSuccess: () => {
      toast.success( "Webhook queued for verification.");
    },
    onError: (error) => {
      toast.error(getApiErrorMessage(error));
    },
    onSettled: () => client.invalidateQueries({ queryKey: ["webhooks"] }),
  });
}
