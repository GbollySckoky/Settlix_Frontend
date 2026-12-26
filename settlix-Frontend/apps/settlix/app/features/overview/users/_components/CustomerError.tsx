import { getApiErrorMessage } from "@/lib/api";
import type { CustomerErrorProps } from "@/lib/interface/customer-interface";

export default function CustomerError({ error, retry }: CustomerErrorProps) {
  return (
    <div
      role="alert"
      className="flex flex-wrap items-center justify-between gap-4 px-6 py-8 text-sm text-destructive"
    >
      {getApiErrorMessage(error)}
      <button
        type="button"
        onClick={retry}
        className="cursor-pointer font-semibold text-primary hover:underline"
      >
        Try again
      </button>
    </div>
  );
}
