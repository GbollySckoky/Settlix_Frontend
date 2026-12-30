export type CheckoutSessionDetails = {
  merchantId?: string;
  merchantName?: string;
  amount?: number;
  currency?: string;
  reference?: string;
  expiresAt?: number;
};

export function readCheckoutSession(token: string): CheckoutSessionDetails {
  try {
    const payloadPart = token.split(".")[1];
    if (!payloadPart) return {};

    const base64 = payloadPart.replace(/-/g, "+").replace(/_/g, "/");
    const json = atob(base64.padEnd(Math.ceil(base64.length / 4) * 4, "="));
    const claims = JSON.parse(json) as Record<string, unknown>;
    const data = objectValue(claims.order) ?? objectValue(claims.data) ?? objectValue(claims.session) ?? claims;
    const amount = Number(data.amount);

    return {
      merchantId: stringValue(claims.merchantId) ??
        stringValue(claims.merchant_id) ??
        stringValue(data.merchantId) ??
        stringValue(data.merchant_id),
      merchantName: stringValue(data.merchantName) ?? stringValue(data.businessName),
      amount: Number.isFinite(amount) && amount > 0 ? amount : undefined,
      currency: stringValue(data.currency),
      reference: stringValue(data.reference),
      expiresAt: typeof claims.exp === "number" ? claims.exp * 1000 : undefined,
    };
  } catch {
    return {};
  }
}

export function formatCheckoutAmount(amount?: number, currency?: string) {
  if (amount === undefined || !currency) return "Order total";
  try {
    return new Intl.NumberFormat("en-NG", {
      style: "currency",
      currency,
      maximumFractionDigits: 2,
    }).format(amount);
  } catch {
    return `${currency} ${amount.toLocaleString()}`;
  }
}

export function formatTimeLeft(seconds: number) {
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;
}

export function isSuccessfulPayment(status: string) {
  return ["success", "successful", "paid", "completed", "complete"].includes(status);
}

export function isFailedPayment(status: string) {
  return ["failed", "failure", "declined", "cancelled", "canceled", "expired", "reversed"].includes(status);
}

function objectValue(value: unknown): Record<string, unknown> | undefined {
  return value && typeof value === "object" && !Array.isArray(value)
    ? value as Record<string, unknown>
    : undefined;
}

function stringValue(value: unknown) {
  return typeof value === "string" && value.trim() ? value : undefined;
}
