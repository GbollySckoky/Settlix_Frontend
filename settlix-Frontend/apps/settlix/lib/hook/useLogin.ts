import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import { getApiErrorMessage } from "@/lib/api";
import { ClientHttps } from "@/lib/clientHtttp";
import { getAccessToken, setAccessToken } from "@/lib/constants/storage";

export default function useLogin() {
  const router = useRouter();
  const mutation = useMutation({
    mutationKey: ["login"],
    mutationFn: ClientHttps.login,
    onSuccess: ({ data }) => {
      const payload = data?.data ?? data;
      const value = payload?.access_token 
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

      toast.success(data?.message || "Sign-in successful.");
      router.replace("/");
    },
    onError: (error) => {
      toast.error(getApiErrorMessage(error));
    },
  });
  return { mutation };
}
