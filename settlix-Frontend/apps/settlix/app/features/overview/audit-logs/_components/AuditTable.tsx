import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { PrivateRoutes } from "@/lib/constants/route";
import type { AuditLogTableProps } from "@/lib/interface/audit-log-interface";
import { AuditRowsSkeleton } from "@/components/ui/AuditLogSkeletons";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

export default function AuditTable({
  entries,
  query,
  loading,
}: AuditLogTableProps) {
  return (
    <Table aria-label="Audit logs" aria-busy={loading}>
      <TableHeader className="bg-muted">
        <TableRow>
          {[
            "Action",
            "Date and time",
            "Actor",
            "Merchant ID",
            "Resource ID",
          ].map((label) => (
            <TableHead key={label} className="px-5 text-muted-foreground">
              {label}
            </TableHead>
          ))}
          <TableHead>
            <span className="sr-only">Details</span>
          </TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {loading ? (
          <AuditRowsSkeleton />
        ) : entries.length ? (
          entries.map((entry) => {
            const href =
              PrivateRoutes.auditLogs +
              "/" +
              encodeURIComponent(entry.id) +
              (query ? "?" + query : "");
            return (
              <TableRow key={entry.id} className="border-border">
                <TableCell className="px-5 py-4">
                  <Link
                    className="font-semibold text-primary hover:underline"
                    href={href}
                  >
                    {entry.action}
                  </Link>
                </TableCell>
                <TableCell className="px-5">
                  <time dateTime={entry.createdAt}>
                    {new Date(entry.createdAt).toLocaleString("en-GB", {
                      dateStyle: "medium",
                      timeStyle: "medium",
                    })}
                  </time>
                </TableCell>
                <TableCell className="px-5">
                  <span className="rounded-md bg-secondary px-2 py-1 text-xs font-medium text-secondary-foreground">
                    {entry.actorType}
                  </span>
                </TableCell>
                {[entry.merchantId, entry.resourceId].map((value, index) => (
                  <TableCell key={index} className="px-5">
                    <span
                      title={value ?? undefined}
                      className="block max-w-36 truncate font-mono text-caption"
                    >
                      {value ?? "—"}
                    </span>
                  </TableCell>
                ))}
                <TableCell className="px-5">
                  <Link
                    href={href}
                    aria-label={"View audit entry " + entry.id}
                    className="block w-fit text-primary"
                  >
                    <ChevronRight size={18} />
                  </Link>
                </TableCell>
              </TableRow>
            );
          })
        ) : (
          <TableRow>
            <TableCell
              className="h-36 text-center text-muted-foreground"
              colSpan={6}
            >
              No audit entries found.
            </TableCell>
          </TableRow>
        )}
      </TableBody>
    </Table>
  );
}
