import { useMutation } from "@tanstack/react-query";
import { ClientHttps } from "@/lib/clientHtttp";

export function useForgotPassword() {
  return useMutation({
    mutationFn: ClientHttps.forgotPassword,
    retry: false,
  });
}

export function useResetPassword() {
  return useMutation({
    mutationFn: ClientHttps.resetPassword,
    retry: false,
  });
}
