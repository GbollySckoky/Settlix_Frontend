import useMerchantStatus from "@/lib/hook/useMerchantStatus";

export default function useReactivateMerchant() {
  return useMerchantStatus("reactivateMerchant");
}
