export type { RecordParams as CustomerParams } from "@/lib/interface/pagination-interface";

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

export interface CustomerErrorProps {
  error: unknown;
  retry: () => void;
}
