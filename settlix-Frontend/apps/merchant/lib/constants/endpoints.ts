type Id = string | number;

const merchant = (merchantId: Id) =>
  `merchants/${encodeURIComponent(merchantId)}`;

/**
 * Merchant API paths relative to the `/api/v1` base URL configured in api.ts.
 * IDs are encoded so values containing reserved URL characters remain safe.
 */
export const MERCHANT_URL = {
  // Public merchant authentication
  signup: "auth/signup",
  resendVerification: "auth/resend-verification",
  login: "auth/login",
  verifyEmail: "auth/verify-email",
  forgotPassword: "auth/forgot-password",
  resetPassword: "auth/reset-password",

  // Merchant profile and membership
  merchants: "merchants",
  merchant,
  me: (merchantId: Id) => `${merchant(merchantId)}/me`,
  members: (merchantId: Id) => `${merchant(merchantId)}/members`,
  memberRole: (merchantId: Id, memberId: Id) =>
    `${merchant(merchantId)}/members/${encodeURIComponent(memberId)}/role`,
  member: (merchantId: Id, memberId: Id) =>
    `${merchant(merchantId)}/members/${encodeURIComponent(memberId)}`,
  apiKeys: (merchantId: Id) => `${merchant(merchantId)}/api-keys`,
  apiKey: (merchantId: Id, keyId: Id) =>
    `${merchant(merchantId)}/api-keys/${encodeURIComponent(keyId)}`,
  invite: (merchantId: Id) => `${merchant(merchantId)}/invite`,
  invitations: (merchantId: Id) => `${merchant(merchantId)}/invitations`,
  acceptInvitation: "merchants/invitations/accept",
  revokeInvitation: (merchantId: Id, invitationId: Id) =>
    `${merchant(merchantId)}/invitations/${encodeURIComponent(invitationId)}/revoke`,

  // Merchant activity and analytics
  analytics: (merchantId: Id) => `${merchant(merchantId)}/analytics`,
  paymentAttempts: (merchantId: Id) =>
    `${merchant(merchantId)}/payment-attempts`,
  paymentAttemptsForPayment: (merchantId: Id, paymentId: Id) =>
    `${merchant(merchantId)}/payments/${encodeURIComponent(paymentId)}/attempts`,

  // Customers and gateway providers
  customers: (merchantId: Id) => `${merchant(merchantId)}/customers`,
  customerByEmail: (merchantId: Id) =>
    `${merchant(merchantId)}/customers/by-email`,
  customer: (merchantId: Id, customerId: Id) =>
    `${merchant(merchantId)}/customers/${encodeURIComponent(customerId)}`,
  providers: (merchantId: Id) => `${merchant(merchantId)}/providers`,
  provider: (merchantId: Id, providerId: Id) =>
    `${merchant(merchantId)}/providers/${encodeURIComponent(providerId)}`,
  verifyProvider: (merchantId: Id, providerId: Id) =>
    `${merchant(merchantId)}/providers/${encodeURIComponent(providerId)}/verify`,
  merchantRouting: (merchantId: Id) => `${merchant(merchantId)}/routing`,
  merchantRoutingProvider: (merchantId: Id, providerId: Id) =>
    `${merchant(merchantId)}/routing/${encodeURIComponent(providerId)}`,

  // Payments
  checkoutSessions: (merchantId: Id) =>
    `${merchant(merchantId)}/payments/checkout-sessions`,
  initializePayment: (merchantId: Id) =>
    `${merchant(merchantId)}/payments/initialize`,
  retryPayment: (merchantId: Id) => `${merchant(merchantId)}/payments/retry`,
  verifyPayment: (merchantId: Id) => `${merchant(merchantId)}/payments/verify`,
  paymentStatus: (merchantId: Id) => `${merchant(merchantId)}/payments/status`,
  payments: (merchantId: Id) => `${merchant(merchantId)}/payments`,
  payment: (merchantId: Id, paymentId: Id) =>
    `${merchant(merchantId)}/payments/${encodeURIComponent(paymentId)}`,

  // Settlements
  settlements: (merchantId: Id) => `${merchant(merchantId)}/settlements`,
  settlement: (merchantId: Id, settlementId: Id) =>
    `${merchant(merchantId)}/settlements/${encodeURIComponent(settlementId)}`,
  settlementReceipt: (merchantId: Id, settlementId: Id) =>
    `${merchant(merchantId)}/settlements/${encodeURIComponent(settlementId)}/receipt`,

  // Refunds
  refunds: (merchantId: Id) => `${merchant(merchantId)}/refunds`,
  refund: (merchantId: Id, refundId: Id) =>
    `${merchant(merchantId)}/refunds/${encodeURIComponent(refundId)}`,
  refreshRefund: (merchantId: Id, refundId: Id) =>
    `${merchant(merchantId)}/refunds/${encodeURIComponent(refundId)}/refresh`,

  // Reconciliation, audit history, and ledger
  reconciliations: (merchantId: Id) =>
    `${merchant(merchantId)}/reconciliations`,
  reconciliation: (merchantId: Id, paymentId: Id) =>
    `${merchant(merchantId)}/reconciliations/${encodeURIComponent(paymentId)}`,
  auditLogs: (merchantId: Id) => `${merchant(merchantId)}/audit-logs`,
  auditLog: (merchantId: Id, logId: Id) =>
    `${merchant(merchantId)}/audit-logs/${encodeURIComponent(logId)}`,
  ledgerAccounts: (merchantId: Id) => `${merchant(merchantId)}/ledger/accounts`,
  ledgerJournals: (merchantId: Id) => `${merchant(merchantId)}/ledger/journals`,
  ledgerEntries: (merchantId: Id) => `${merchant(merchantId)}/ledger/entries`,

  // Gateway webhooks
  paystackWebhook: "webhooks/paystack",
  flutterwaveWebhook: "webhooks/flutterwave",
  monnifyWebhook: "webhooks/monnify",
} as const;
