import useMerchantStatus from "@/lib/hook/useMerchantStatus";

export default function useSuspendMerchant() {
  return useMerchantStatus("suspendMerchant");
}
