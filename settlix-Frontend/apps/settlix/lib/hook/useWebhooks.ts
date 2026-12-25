import { useQuery } from "@tanstack/react-query";
import { ClientHttps } from "@/lib/clientHtttp";
import type { WebhookParams } from "@/lib/interface/webhook-interface";

export default function useWebhooks(params: WebhookParams = {}) {
  return useQuery({
    queryKey: ["webhooks", params],
    queryFn: ({ signal }) => ClientHttps.webhooks(params, signal),
    retry: false,
  });
}
