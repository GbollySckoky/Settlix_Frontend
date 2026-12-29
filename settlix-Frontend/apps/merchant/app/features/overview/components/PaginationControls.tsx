type PaginationControlsProps = {
  page: number;
  totalPages: number;
  total: number;
  itemLabel: string;
  disabled?: boolean;
  onPageChange: (page: number) => void;
};

export default function PaginationControls({
  page,
  totalPages,
  total,
  itemLabel,
  disabled = false,
  onPageChange,
}: PaginationControlsProps) {
  if (totalPages <= 1) return null;

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border px-4 py-3 text-sm">
      <p className="text-muted-foreground">
        {total} {itemLabel}
      </p>
      <div className="flex items-center gap-3">
        <span className="text-muted-foreground">
          Page {page} of {totalPages}
        </span>
        <button
          type="button"
          disabled={page <= 1 || disabled}
          onClick={() => onPageChange(Math.max(1, page - 1))}
          className="h-8 rounded-md border border-border px-2.5 font-medium hover:bg-muted disabled:cursor-not-allowed disabled:opacity-50"
        >
          Previous
        </button>
        <button
          type="button"
          disabled={page >= totalPages || disabled}
          onClick={() => onPageChange(Math.min(totalPages, page + 1))}
          className="h-8 rounded-md border border-border px-2.5 font-medium hover:bg-muted disabled:cursor-not-allowed disabled:opacity-50"
        >
          Next
        </button>
      </div>
    </div>
  );
}
