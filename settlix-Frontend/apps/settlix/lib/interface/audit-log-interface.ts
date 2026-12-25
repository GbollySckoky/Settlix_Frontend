export interface AuditLog {
  id: string;
  merchantId: string;
  action: string;
  actorType: string;
  actorId: string | null;
  resourceId: string;
  previous: string | null;
  current: string | null;
  createdAt: string;
}

export interface AuditLogTableProps {
  entries: AuditLog[];
  query: string;
  loading: boolean;
}

export interface AuditErrorProps {
  error: unknown;
  retry: () => void;
}
