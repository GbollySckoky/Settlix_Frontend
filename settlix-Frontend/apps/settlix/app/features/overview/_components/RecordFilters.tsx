import ApplyFiltersButton from "@/app/features/overview/_components/ApplyFiltersButton";
import { useRouter, useSearchParams } from "next/navigation";
import type { RecordFiltersProps } from "@/lib/interface/pagination-interface";

const field =
  "mt-1.5 block h-10 w-full rounded-lg border border-input bg-card px-3 text-sm font-normal text-foreground focus:outline-primary";
export default function RecordFilters({
  route,
  resetRoute = route,
  children,
}: RecordFiltersProps) {
  const router = useRouter();
  const search = useSearchParams();
  return (
    <form
      key={search.toString()}
      className="flex flex-wrap items-end gap-3 px-5 text-caption font-medium text-muted-foreground"
      onSubmit={(event) => {
        event.preventDefault();
        const values = new FormData(event.currentTarget);
        const params = new URLSearchParams();
        for (const [key, value] of values)
          if (String(value).trim()) params.set(key, String(value).trim());
        router.push(route + (params.size ? "?" + params : ""));
      }}
    >
      <label className="min-w-0 basis-full lg:flex-[2_1_14rem]">
        Merchant ID
        <input
          name="merchantId"
          className={field}
          defaultValue={search.get("merchantId") ?? ""}
          placeholder="All merchants"
          pattern="[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}"
          title="Enter a merchant UUID"
        />
      </label>
      <label className="min-w-0 flex-[1_1_10rem] lg:flex-none">
        From
        <input
          type="date"
          name="from"
          className={field}
          defaultValue={search.get("from") ?? ""}
          onChange={(e) => {
            const end = e.currentTarget.form?.elements.namedItem("to");
            if (end instanceof HTMLInputElement)
              end.min = e.currentTarget.value;
          }}
        />
      </label>
      <label className="min-w-0 flex-[1_1_10rem] lg:flex-none">
        To
        <input
          type="date"
          name="to"
          className={field}
          min={search.get("from") ?? ""}
          defaultValue={search.get("to") ?? ""}
        />
      </label>
      {children}
      <div className="flex gap-2">
        <ApplyFiltersButton />
        <button
          type="reset"
          onClick={() => router.push(resetRoute)}
          className="h-10 cursor-pointer px-2 text-sm text-primary"
        >
          Reset
        </button>
      </div>
    </form>
  );
}
