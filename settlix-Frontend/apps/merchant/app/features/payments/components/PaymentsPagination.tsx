type PaymentsPaginationProps = {
  page: number;
  totalPages: number;
  total: number;
  disabled: boolean;
  onPageChange: (page: number) => void;
};

export default function PaymentsPagination({
  page,
  totalPages,
  total,
  disabled,
  onPageChange,
}: PaymentsPaginationProps) {
  return (
    <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-border px-4 py-4 text-sm text-muted-foreground sm:px-5">
      <p>
        {total} {total === 1 ? "payment" : "payments"}
      </p>
      <div className="flex items-center gap-2">
        {totalPages > 0 && (
          <span className="mr-1 hidden sm:inline">
            Page {page} of {Math.max(totalPages, 1)}
          </span>
        )}
        <button
          type="button"
          onClick={() => onPageChange(Math.max(1, page - 1))}
          disabled={page <= 1 || disabled}
          className="h-10 rounded-lg border border-border px-4 font-medium hover:bg-muted disabled:cursor-not-allowed disabled:opacity-50"
        >
          Previous
        </button>
        <button
          type="button"
          onClick={() => onPageChange(Math.min(totalPages, page + 1))}
          disabled={page >= totalPages || disabled}
          className="h-10 rounded-lg border border-border px-4 font-medium hover:bg-muted disabled:cursor-not-allowed disabled:opacity-50"
        >
          Next
        </button>
      </div>
    </footer>
  );
}
