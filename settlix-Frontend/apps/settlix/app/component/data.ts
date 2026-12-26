import { PrivateRoutes } from "@/lib/constants/route";
import type { Permission } from "@/lib/constants/permissions";

type SidebarItem = {
  title: string;
  slug: string;
  href?: string;
  icon: string;
  count?: number;
  permission: Permission;
};

export const sideBarData: { group: string; items: SidebarItem[] }[] = [
  {
    group: "Platform",
    items: [
      {
        title: "Overview",
        slug: "",
        permission: "overview.view",
        icon: "M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z",
      },
      {
        title: "Payments",
        slug: "payments",
        permission: "payments.view",
        href: PrivateRoutes.payments,
        icon: "M3 7h17l-4-4 M21 17H4l4 4",
      },
      {
        title: "Users",
        slug: "users",
        permission: "users.view",
        href: PrivateRoutes.users,
        icon: "M15 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0 M18 4q6 3 0 6 M3 20q1-11 16 0",
      },
      {
        title: "Members",
        slug: "members",
        permission: "members.view",
        href: PrivateRoutes.merchantUsers,
        icon: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2 M13 7a4 4 0 1 1-8 0 M19 8v6m-3-3h6",
      },
      {
        title: "Merchants",
        slug: "merchants",
        permission: "merchants.view",
        href: PrivateRoutes.merchants,
        icon: "M3 9l9-6 9 6z M6 12v6 M12 12v6 M18 12v6 M3 21h18",
      },
    ],
  },
  {
    group: "Operations",
    items: [
      {
        title: "Providers",
        slug: "providers",
        permission: "providers.view",
        href: PrivateRoutes.providers,
        icon: "M4 4l4 5 M4 20 18 4 M12 4h6v6 M14 15l5 5 M13 20h6v-6",
      },
      {
        title: "Reconciliation",
        slug: "reconciliation",
        permission: "reconciliation.view",
        href: PrivateRoutes.reconciliation,
        icon: "M5 3h14v18H5z M8 11l3 3 5-6",
      },
      {
        title: "Finance",
        slug: "finance",
        permission: "refunds.view",
        href: PrivateRoutes.finance,
        icon: "M4 5h15V3L4 5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h17V7H4m17 5h-5a2 2 0 0 0 0 4h5",
      },
      {
        title: "Ledger",
        slug: "ledger",
        permission: "ledger.view",
        href: PrivateRoutes.ledger,
        icon: "M6 3h14v18H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2ZM4 19a2 2 0 0 1 2-2h14M9 8h6m-6 4h4",
      },
      {
        title: "Webhooks",
        slug: "webhooks",
        permission: "webhooks.view",
        href: PrivateRoutes.webhooks,
        icon: "M8 6l-6 6 6 6 M16 6l6 6-6 6 M14 3l-4 18",
      },
    ],
  },
  {
    group: "Governance",
    items: [
      {
        title: "Staff",
        slug: "staff",
        permission: "staff.manage",
        href: PrivateRoutes.staff,
        icon: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2 M13 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0 M19 8v6m-3-3h6",
      },
      {
        title: "Audit log",
        slug: "audit-logs",
        permission: "auditLogs.view",
        href: PrivateRoutes.auditLogs,
        icon: "M3 7h5m4 0h9 M8 5h4v4H8z M3 18h10m4 0h4 M13 16h4v4h-4z",
      },
    ],
  },
];
