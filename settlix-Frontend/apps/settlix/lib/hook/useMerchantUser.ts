import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { getApiErrorMessage } from "@/lib/api";
import { ClientHttps } from "@/lib/clientHtttp";
import type { MerchantUser } from "@/lib/interface/merchant-interface";

export function useMerchantUser(id: string) {
  return useQuery({
    queryKey: ["merchant-users", id],
    queryFn: ({ signal }) => ClientHttps.user(id, signal),
    enabled: !!id,
    retry: false,
  });
}
export function useUserStatus() {
  const cache = useQueryClient();
  return useMutation({
    mutationFn: ClientHttps.updateUserStatus,
    retry: false,
    onSuccess: async (result) => {
      cache.setQueryData<MerchantUser>(
        ["merchant-users", result.id],
        (current) => (current ? { ...current, ...result } : current),
      );
      toast.success(
        result.isSuspended ? "User suspended." : "User reactivated.",
      );
      await cache.invalidateQueries({ queryKey: ["merchant-users"] });
    },
    onError: (error) => toast.error(getApiErrorMessage(error)),
  });
}
