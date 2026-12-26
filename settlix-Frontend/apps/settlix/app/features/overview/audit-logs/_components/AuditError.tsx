import { isAxiosError } from "axios";
import Link from "next/link";
import { PublicRoutes } from "@/lib/constants/route";
import { getApiErrorMessage } from "@/lib/api";
import type { AuditErrorProps } from "@/lib/interface/audit-log-interface";
export default function AuditError({ error, retry }: AuditErrorProps) {
  const status = isAxiosError(error) ? error.response?.status : undefined;
  return (
    <div
      role="alert"
      data-request-error=""
      className="flex flex-col items-center gap-2 text-center p-5 text-sm text-destructive"
    >
      {status === 401
        ? "Your session has expired."
        : status === 403
          ? "You don’t have permission to view these audit logs."
          : status === 404
            ? "Audit entry not found."
            : getApiErrorMessage(error)}
      {status === 401 ? (
        <Link className="font-medium underline" href={PublicRoutes.login}>
          Sign in
        </Link>
      ) : (
        status !== 403 &&
        status !== 404 && (
          <button
            className="cursor-pointer font-semibold text-primary hover:underline"
            onClick={retry}
          >
            Retry
          </button>
        )
      )}
    </div>
  );
}
