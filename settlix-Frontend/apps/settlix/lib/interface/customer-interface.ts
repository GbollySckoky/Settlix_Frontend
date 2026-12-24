import type { PaginationParams } from "@/lib/interface/pagination-interface";

export interface CustomerParams extends PaginationParams {
  merchantId?: string;
  from?: string;
  to?: string;
}

export interface Customer {
  id: string;
  merchantId: string;
  firstName: string;
  lastName: string;
  email: string;
  createdAt: string;
}

export interface CustomerDetails extends Customer {
  phone: string | null;
}

export interface CustomerTableProps {
  customers: Customer[];
  query: string;
  loading: boolean;
}

export interface CustomerPaginationProps {
  page: number;
  total: number;
  totalPages: number;
  limit: number;
  onPageChange: (page: number) => void;
}

export interface CustomerErrorProps {
  error: unknown;
  retry: () => void;
}
