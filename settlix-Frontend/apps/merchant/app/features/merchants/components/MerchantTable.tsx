"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { MerchantRowsSkeleton } from "@/components/ui/MerchantSkeletons";
import { getApiErrorMessage } from "@/lib/api";
import type {
  Merchant,
  MerchantListResponse,
} from "@/lib/interfaces/merchant-interface";

function createdDate(value?: string) {
  if (!value) return "—";
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "—" : date.toLocaleDateString();
}

export default function MerchantTable({
  data,
  isPending,
  error,
  onRetry,
}: {
  data?: MerchantListResponse;
  isPending: boolean;
  error: Error | null;
  onRetry: () => void;
}) {
  const router = useRouter();

  return (
    <section className="overflow-hidden rounded-xl border border-border bg-card shadow-xs">
      <Table aria-label="Merchants" aria-busy={isPending}>
        <TableHeader>
          <TableRow>
            <TableHead>Business name</TableHead>
            <TableHead>Merchant ID</TableHead>
            <TableHead>Country</TableHead>
            <TableHead>Website</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Created</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {isPending && <MerchantRowsSkeleton />}
          {error && (
            <TableRow>
              <TableCell colSpan={6} className="py-8 text-center">
                <p role="alert" className="text-destructive">
                  {getApiErrorMessage(error)}
                </p>
                <button
                  type="button"
                  onClick={onRetry}
                  className="mt-2 cursor-pointer font-medium text-primary hover:underline"
                >
                  Try again
                </button>
              </TableCell>
            </TableRow>
          )}
          {!isPending && !error && !data?.data.length && (
            <TableRow>
              <TableCell
                colSpan={6}
                className="py-10 text-center text-muted-foreground"
              >
                No merchants yet. Create one to get started.
              </TableCell>
            </TableRow>
          )}
          {data?.data.map((merchant: Merchant) => {
            const href = `/merchants/${encodeURIComponent(merchant.id)}`;
            return (
              <TableRow
                key={merchant.id}
                role="link"
                tabIndex={0}
                aria-label={`Open ${merchant.businessName}`}
                className="cursor-pointer focus-visible:outline-2 focus-visible:outline-primary"
                onClick={(event) => {
                  if (
                    (event.target as Element).closest(
                      "a, button, input, select",
                    )
                  )
                    return;
                  router.push(href);
                }}
                onKeyDown={(event) => {
                  if (
                    event.target === event.currentTarget &&
                    (event.key === "Enter" || event.key === " ")
                  ) {
                    event.preventDefault();
                    router.push(href);
                  }
                }}
              >
                <TableCell>
                  <Link
                    href={href}
                    className="font-semibold text-primary hover:underline"
                  >
                    {merchant.businessName}
                  </Link>
                </TableCell>
                <TableCell className="font-mono text-xs">
                  {merchant.id}
                </TableCell>
                <TableCell>{merchant.country}</TableCell>
                <TableCell>
                  {merchant.website ? (
                    <a
                      href={merchant.website}
                      target="_blank"
                      rel="noreferrer"
                      className="text-primary hover:underline"
                    >
                      {merchant.website}
                    </a>
                  ) : (
                    "—"
                  )}
                </TableCell>
                <TableCell>{merchant.status ?? "—"}</TableCell>
                <TableCell>{createdDate(merchant.createdAt)}</TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </section>
  );
}
