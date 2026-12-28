"use client"
import { useMutation } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { getApiErrorMessage } from "@/lib/api";
import { ClientHttps } from "@/lib/clientHttps";
import type { AuthResponse } from "@/lib/interfaces/auth-interface";
import { getAccessToken, setAccessToken } from "@/lib/constants/storage";
import { useRouter } from "next/navigation";


function useAuthMutation<TVariables>(
  mutationKey: string,
  mutationFn: (variables: TVariables) => Promise<AuthResponse>,
  successMessage: string,
) {
  return useMutation({
    mutationKey: [mutationKey],
    mutationFn,
    retry: false,
    onSuccess: (response) => {
      toast.success(response.message || successMessage);
    },
    onError: (error) => {
      toast.error(getApiErrorMessage(error));
    },
  });
}

export function useSignup() {
  return useAuthMutation("signup", ClientHttps.signup, "Account created.");
}

export function useResendVerification() {
  return useAuthMutation(
    "resend-verification",
    ClientHttps.resendVerification,
    "Verification code sent.",
  );
}

export function useLogin() {
  const router = useRouter()
  const mutation = useMutation({
    mutationKey: ["login"],
    mutationFn: ClientHttps.login,
    retry: false,
    onSuccess: (response) => {
      const payload = response?.data ?? response;
      const value = payload?.access_token;
      const token = typeof value === "string" ? value.trim() : "";
      if (!token || token === "undefined" || token === "null") {
        toast.error("The login response did not include an access token.");
        return;
      }

      setAccessToken(token);
      if (getAccessToken() !== token) {
        toast.error(
          "Could not save your session. Please allow cookies and try again.",
        );
        return;
      }

      toast.success(response.message || "Sign-in successful.");
      router.replace('/')
    },
    onError: (error) => {
      toast.error(getApiErrorMessage(error));
    },
  });
  return { mutation };
}

export function useVerifyEmail() {
  return useAuthMutation(
    "verify-email",
    ClientHttps.verifyEmail,
    "Email verified successfully.",
  );
}

export function useForgotPassword() {
  return useAuthMutation(
    "forgot-password",
    ClientHttps.forgotPassword,
    "Password reset instructions sent.",
  );
}

export function useResetPassword() {
  return useAuthMutation(
    "reset-password",
    ClientHttps.resetPassword,
    "Password reset successfully.",
  );
}
