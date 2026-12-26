type Id = string | number;

const user = (id: Id) => `admin/users/${encodeURIComponent(id)}`;
const transaction = (id: Id) => `admin/transactions/${encodeURIComponent(id)}`;
const merchant = (id: Id) => `admin/merchants/${encodeURIComponent(id)}`;
const merchantRouting = (id: Id) => `${merchant(id)}/routing`;

// Axios supplies the /api/v1 prefix.
export const ENDPOINTURL = {
  staff: "admin/staff",
  invite: "admin/auth/invite",
  acceptInvite: "admin/auth/accept-invite",
  invitations: "admin/auth/invitations",
  revokeInvitation: (id: Id) =>
    `admin/auth/invitations/${encodeURIComponent(id)}/revoke`,
  staffRole: (id: Id) => `admin/staff/${encodeURIComponent(id)}/role`,
  deactivateStaff: (id: Id) =>
    `admin/staff/${encodeURIComponent(id)}/deactivate`,
  reactivateStaff: (id: Id) =>
    `admin/staff/${encodeURIComponent(id)}/reactivate`,
  login: "admin/auth/login",
  me: "admin/auth/me",

  // GET
  analytics: "admin/analytics",
  paymentAnalytics: "admin/analytics/payments",
  providers: "admin/providers",
  webhooks: "admin/webhooks",
  customers: "admin/customers",
  customer: (id: Id) => `admin/customers/${encodeURIComponent(id)}`,
  users: "admin/users",
  user,
  merchants: "admin/merchants",
  merchant,
  merchantMembers: (id: Id) => `${merchant(id)}/members`,
  merchantTransactions: (id: Id) => `${merchant(id)}/transactions`,
  merchantRouting,

  ledgerAccounts: "admin/ledger/accounts",
  ledgerEntries: "admin/ledger/entries",
  ledgerJournals: "admin/ledger/journals",
  transactions: "admin/transactions",
  transaction,
  transactionAttempts: (id: Id) => `${transaction(id)}/attempts`,
  paymentAttempts: "admin/payment-attempts",
  refunds: "admin/refunds",
  refund: (id: Id) => `admin/refunds/${encodeURIComponent(id)}`,
  settlements: "admin/settlements",
  settlement: (id: Id) => `admin/settlements/${encodeURIComponent(id)}`,
  reconciliations: "admin/reconciliations",
  reconciliation: (id: Id) => `admin/reconciliations/${encodeURIComponent(id)}`,
  unreconciledPayments: "admin/unreconciled-payments",
  auditLogs: "admin/audit-logs",
  auditLog: (id: Id) => `admin/audit-logs/${encodeURIComponent(id)}`,

  // POST
  retryWebhook: (id: Id) => `admin/webhooks/${encodeURIComponent(id)}/retry`,
  forgotPassword: "admin/auth/forgot-password",
  resetPassword: "admin/auth/reset-password",

  // PATCH
  suspendUser: (id: Id) => `${user(id)}/suspend`,
  reactivateUser: (id: Id) => `${user(id)}/reactivate`,
  suspendMerchant: (id: Id) => `${merchant(id)}/suspend`,
  reactivateMerchant: (id: Id) => `${merchant(id)}/reactivate`,
  updateMerchantRouting: (id: Id, providerId: Id) =>
    `${merchantRouting(id)}/${encodeURIComponent(providerId)}`,
} as const;
