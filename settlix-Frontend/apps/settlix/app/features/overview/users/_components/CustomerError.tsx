import { getApiErrorMessage } from "@/lib/api";
import type { CustomerErrorProps } from "@/lib/interface/customer-interface";

export default function CustomerError({ error, retry }: CustomerErrorProps) {
  return (
    <div
      role="alert"
      data-request-error=""
      className="flex flex-col items-center gap-2 text-center px-6 py-8 text-sm text-destructive"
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
