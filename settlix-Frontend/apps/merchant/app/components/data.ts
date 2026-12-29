export type SidebarItem = {
  title: string;
  slug: string;
  href: string;
  icon: string;
};

export type SidebarGroup = {
  group: string;
  items: SidebarItem[];
};

export const sideBarData: SidebarGroup[] = [
  {
    group: "Workspace",
    items: [
      {
        title: "Overview",
        slug: "overview",
        href: "/",
        icon: "M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z",
      },
      {
        title: "Payments",
        slug: "payments",
        href: "/payments",
        icon: "M3 7h17l-4-4 M21 17H4l4 4",
      },
      {
        title: "Customers",
        slug: "customers",
        href: "/customers",
        icon: "M15 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0 M18 4q6 3 0 6 M3 20q1-11 16 0",
      },
    ],
  },
  {
    group: "Orchestration",
    items: [
      {
        title: "Providers",
        slug: "providers",
        href: "/providers",
        icon: "M3 9l9-6 9 6z M6 12v6 M12 12v6 M18 12v6 M3 21h18",
      },
      {
        title: "Reconciliation",
        slug: "reconciliation",
        href: "/reconciliation",
        icon: "M5 3h14v18H5z M8 11l3 3 5-6",
      },
      {
        title: "Ledger",
        slug: "ledger",
        href: "/ledger",
        icon: "M6 3h14v18H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2ZM4 19a2 2 0 0 1 2-2h14M9 8h6m-6 4h4",
      },
    ],
  },
  {
    group: "Finance",
    items: [
      {
        title: "Settlements",
        slug: "settlements",
        href: "/settlements",
        icon: "M3 7h18M5 7V5h14v2M5 7v12h14V7M8 11h8m-8 4h5",
      },
      {
        title: "Refunds",
        slug: "refunds",
        href: "/refunds",
        icon: "M4 7h13a4 4 0 0 1 0 8H7m0 0 4-4m-4 4 4 4",
      },
    ],
  },
  {
    group: "System",
    items: [
      {
        title: "Webhooks",
        slug: "webhooks",
        href: "/webhooks",
        icon: "M8 6l-6 6 6 6 M16 6l6 6-6 6 M14 3l-4 18",
      },
      {
        title: "API keys",
        slug: "api-keys",
        href: "/api-keys",
        icon: "M7 14a5 5 0 1 1 4.58-3H22v4h-3v3h-3v-3h-4.42A5 5 0 0 1 7 14Z",
      },
      {
        title: "Audit logs",
        slug: "audit-logs",
        href: "/audit-logs",
        icon: "M8 6h13 M8 12h13 M8 18h13 M3 6h.01 M3 12h.01 M3 18h.01",
      },
      {
        title: "Settings",
        slug: "settings",
        href: "/settings",
        icon: "M4 7h16 M4 17h16 M9 4v6 M15 14v6",
      },
    ],
  },
];
