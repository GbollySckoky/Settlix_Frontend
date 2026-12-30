const apiBase = (
  process.env.NEXT_PUBLIC_API_BASE_URL ??
  "https://settflix.onrender.com/api/v1"
).replace(/\/$/, "");

export type PaymentGateway = "paystack" | "flutterwave" | "monnify";
export type PaymentMethod = "card";

export type CheckoutCustomer = {
  email: string;
  firstName: string;
  lastName: string;
  phone: string;
};

export type InitializePaymentRequest = {
  paymentMethod: PaymentMethod;
  paymentGateway: PaymentGateway;
  customer: CheckoutCustomer;
  checkoutToken: string;
};

export type RetryPaymentRequest = {
  paymentMethod: PaymentMethod;
  customer: CheckoutCustomer;
  checkoutToken: string;
};

export type CheckoutPaymentResponse = {
  status?: string;
  paymentStatus?: string;
  reference?: string;
  paymentReference?: string;
  authorizationUrl?: string;
  checkoutUrl?: string;
  redirectUrl?: string;
  paymentUrl?: string;
  url?: string;
  authorization_url?: string;
  checkout_url?: string;
  amount?: number | string;
  currency?: string;
  payment?: CheckoutPaymentResponse;
  [key: string]: unknown;
};

function unwrap(value: unknown): CheckoutPaymentResponse {
  if (!value || typeof value !== "object") return {};
  const result = value as Record<string, unknown>;
  if (result.data && typeof result.data === "object") return unwrap(result.data);
  return result as CheckoutPaymentResponse;
}

async function post<TBody extends object>(
  merchantId: string,
  endpoint: "initialize" | "verify" | "status" | "retry",
  body: TBody,
): Promise<CheckoutPaymentResponse> {
  const response = await fetch(
    `${apiBase}/merchants/${encodeURIComponent(merchantId)}/payments/${endpoint}`,
    {
      method: "POST",
      headers: { Accept: "application/json", "Content-Type": "application/json" },
      body: JSON.stringify(body),
      cache: "no-store",
    },
  );

  let payload: unknown;
  try {
    payload = await response.json();
  } catch {
    payload = undefined;
  }
  if (!response.ok) {
    const message =
      payload && typeof payload === "object" &&
      typeof (payload as Record<string, unknown>).message === "string"
        ? String((payload as Record<string, unknown>).message)
        : `Payment request failed (${response.status}).`;
    throw new Error(message);
  }
  return unwrap(payload);
}

export function initializeCheckoutPayment(
  merchantId: string,
  body: InitializePaymentRequest,
) {
  return post(merchantId, "initialize", body);
}

export function verifyCheckoutPayment(merchantId: string, checkoutToken: string) {
  return post(merchantId, "verify", { checkoutToken });
}

export function getCheckoutPaymentStatus(merchantId: string, checkoutToken: string) {
  return post(merchantId, "status", { checkoutToken });
}

export function retryCheckoutPayment(
  merchantId: string,
  body: RetryPaymentRequest,
) {
  return post(merchantId, "retry", body);
}

export function checkoutRedirectUrl(
  response: CheckoutPaymentResponse,
): string | undefined {
  const direct =
    response.authorizationUrl ??
    response.checkoutUrl ??
    response.redirectUrl ??
    response.paymentUrl ??
    response.url ??
    response.authorization_url ??
    response.checkout_url;
  if (direct) return direct;
  return response.payment ? checkoutRedirectUrl(response.payment) : undefined;
}

export function paymentStatus(response: CheckoutPaymentResponse) {
  const value = response.status ?? response.paymentStatus ?? response.payment?.status;
  return typeof value === "string" ? value.toLowerCase() : "pending";
}
