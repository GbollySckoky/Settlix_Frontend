export interface PaginationParams {
  page?: number;
  limit?: number;
}

export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export interface RecordParams extends PaginationParams {
  merchantId?: string;
  from?: string;
  to?: string;
}

export interface RecordFiltersProps {
  resetRoute?: string;
  children?: import("react").ReactNode;
  route: string;
}

export interface RecordPaginationProps {
  page: number;
  total: number;
  totalPages: number;
  limit: number;
  label: string;
  onPageChange: (page: number) => void;
}

export interface RecordTableProps {
  columns: string[];
  rows: { id: string; cells: import("react").ReactNode[] }[];
  loading: boolean;
  error: unknown;
  retry: () => void;
}

export interface RecordDetailsProps {
  title: string;
  route: string;
  loading: boolean;
  error: unknown;
  retry: () => void;
  fields: Record<string, string | null>;
}
