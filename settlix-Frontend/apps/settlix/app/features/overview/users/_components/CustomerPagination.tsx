import type { CustomerPaginationProps } from "@/lib/interface/customer-interface";

const button =
  "cursor-pointer rounded-lg border border-border px-3 py-2 text-foreground hover:bg-muted disabled:cursor-default disabled:opacity-40";
export default function CustomerPagination({
  page,
  total,
  totalPages,
  limit,
  onPageChange,
}: CustomerPaginationProps) {
  return (
    <nav
      aria-label="User pages"
      className="flex flex-wrap items-center justify-between gap-3 border-t border-border px-5 pt-4 text-sm text-muted-foreground"
    >
      <span>
        {page <= totalPages
          ? `${(page - 1) * limit + 1}–${Math.min(page * limit, total)} of ${total} users`
          : `${total} users`}
      </span>
      <div className="flex gap-2">
        <button
          className={button}
          disabled={page <= 1}
          onClick={() => onPageChange(page - 1)}
        >
          Previous
        </button>
        <button
          className={button}
          disabled={page >= totalPages}
          onClick={() => onPageChange(page + 1)}
        >
          Next
        </button>
      </div>
    </nav>
  );
}
