import { useMutation } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { getApiErrorMessage } from "@/lib/api";
import { ClientHttps } from "@/lib/clientHttps";
import { useActiveMerchant } from "@/lib/hooks/useActiveMerchant";
import type { CreateCheckoutSessionRequest } from "@/lib/interfaces/merchant-interface";

export function useCreateCheckoutSession() {
  const { merchantId } = useActiveMerchant();
  return useMutation({
    mutationKey: ["merchants", "checkout-sessions", "create", merchantId],
    mutationFn: (payload: CreateCheckoutSessionRequest) =>
      ClientHttps.createCheckoutSession(merchantId, payload),
    retry: false,
    onSuccess: () => toast.success("Checkout session created."),
    onError: (error) => toast.error(getApiErrorMessage(error)),
  });
}
