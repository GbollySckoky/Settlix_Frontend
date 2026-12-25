import { useRouter, useSearchParams } from "next/navigation";
function dateFilter(value: string | null, end = false) {
  if (!value) return;
  const date = new Date(value + (end ? "T23:59:59.999" : "T00:00:00"));
  return Number.isFinite(date.getTime()) ? date.toISOString() : undefined;
}

export default function useRecordFilters(route: string) {
  const search = useSearchParams();
  const router = useRouter();
  const page = Number(search.get("page"));
  const filters = {
    page: Number.isSafeInteger(page) && page > 0 ? page : 1,
    limit: 20,
    merchantId: search.get("merchantId") || undefined,
    from: dateFilter(search.get("from")),
    to: dateFilter(search.get("to"), true),
  };
  const query = search.toString();
  function onPageChange(page: number) {
    const params = new URLSearchParams(query);
    params.set("page", String(page));
    router.push(route + "?" + params);
  }
  return { filters, query, onPageChange };
}
