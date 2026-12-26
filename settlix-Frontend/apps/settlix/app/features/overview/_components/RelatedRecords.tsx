import { Card } from "@/components/ui/card";
import type { RelatedRecordsProps } from "@/lib/interface/pagination-interface";
import RecordPagination from "@/app/features/overview/_components/RecordPagination";
import { RecordTable } from "@/app/features/overview/_components/RecordView";

export default function RelatedRecords<T extends { id: string }>({
  title,
  columns,
  query,
  cells,
  onPageChange,
}: RelatedRecordsProps<T>) {
  const { data, error, isPending, refetch } = query;
  return (
    <Card className="min-w-0 gap-5 border-border shadow-xs">
      <h2 className="section-title px-5">{title}</h2>
      <RecordTable
        columns={columns}
        loading={isPending}
        error={error}
        retry={() => void refetch()}
        rows={
          data?.data.map((item) => ({ id: item.id, cells: cells(item) })) ?? []
        }
      />
      {data && !error && (
        <RecordPagination
          {...data.pagination}
          label={title.toLowerCase()}
          onPageChange={onPageChange}
        />
      )}
    </Card>
  );
}
