import Link from "next/link";
import { ChevronRight } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { CustomerRowsSkeleton } from "@/components/ui/CustomerSkeletons";
import { PrivateRoutes } from "@/lib/constants/route";
import type { CustomerTableProps } from "@/lib/interface/customer-interface";

export default function CustomerTable({
  customers,
  query,
  loading,
}: CustomerTableProps) {
  return (
    <Table aria-label="Users" aria-busy={loading}>
      <TableHeader className="bg-muted">
        <TableRow>
          {["Name", "Email address", "Merchant ID", "Created"].map((label) => (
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
          <CustomerRowsSkeleton />
        ) : customers.length ? (
          customers.map((c) => {
            const href =
              PrivateRoutes.users +
              "/" +
              encodeURIComponent(c.id) +
              (query ? "?" + query : "");
            const name =
              [c.firstName, c.lastName].filter(Boolean).join(" ") ||
              c.email ||
              c.id;
            return (
              <TableRow key={c.id} className="border-border">
                <TableCell className="px-5 py-4">
                  <Link
                    href={href}
                    className="flex items-center gap-3 font-semibold text-primary hover:underline"
                  >
                    <span
                      aria-hidden="true"
                      className="grid size-9 place-items-center rounded-full bg-secondary text-xs uppercase"
                    >
                      {c.firstName?.[0]}
                      {c.lastName?.[0]}
                    </span>
                    {name}
                  </Link>
                </TableCell>
                <TableCell className="px-5">{c.email || "—"}</TableCell>
                <TableCell className="px-5 font-mono text-caption">
                  {c.merchantId}
                </TableCell>
                <TableCell className="px-5">
                  {new Date(c.createdAt).toLocaleDateString("en-GB", {
                    day: "numeric",
                    month: "short",
                    year: "numeric",
                  })}
                </TableCell>
                <TableCell className="px-5">
                  <Link
                    href={href}
                    aria-label={"View " + name}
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
              colSpan={5}
              className="h-36 text-center text-muted-foreground"
            >
              No users found for these filters.
            </TableCell>
          </TableRow>
        )}
      </TableBody>
    </Table>
  );
}
