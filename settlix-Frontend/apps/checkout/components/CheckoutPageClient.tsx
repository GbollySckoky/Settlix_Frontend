"use client";

import { useState } from "react";
import { useParams, useSearchParams } from "next/navigation";
import CheckoutHeader from "./CheckoutHeader";
import CheckoutOrderSummary from "./CheckoutOrderSummary";
import CheckoutPaymentForm from "./CheckoutPaymentForm";
import CheckoutStatusPanel from "./CheckoutStatusPanel";
import styles from "../app/page.module.css";
import type { CheckoutCustomer, PaymentGateway } from "../lib/checkout-api";
import { formatCheckoutAmount, readCheckoutSession } from "../lib/checkout-session";
import { useCheckoutFlow } from "../hooks/useCheckoutFlow";
import { useSecondsLeft } from "../hooks/useSecondsLeft";

const gatewayReturnParams = ["return", "reference", "trxref", "transaction_id", "status"];

export default function CheckoutPageClient() {
  const searchParams = useSearchParams();
  const pathParams = useParams<{ token?: string }>();
  const checkoutToken = getCheckoutToken(searchParams, pathParams.token);
  const session = readCheckoutSession(checkoutToken);
  const merchantId =
    searchParams.get("merchantId") ??
    searchParams.get("merchant_id") ??
    session.merchantId ??
    "";
  const returnedFromGateway = gatewayReturnParams.some((key) => searchParams.has(key));
  const [retryFormOpen, setRetryFormOpen] = useState(false);
  const [customerForRetry, setCustomerForRetry] = useState<CheckoutCustomer | null>(null);
  const flow = useCheckoutFlow({ merchantId, checkoutToken, returnedFromGateway });
  const secondsLeft = useSecondsLeft(session.expiresAt);

  function handlePayment(customer: CheckoutCustomer, gateway: PaymentGateway) {
    setCustomerForRetry(customer);
    if (flow.state === "failed") {
      void flow.retryPayment(customer);
      return;
    }
    void flow.initializePayment(customer, gateway);
  }

  // "ready" after a gateway return means the check is about to start.
  const processing = ["submitting", "verifying", "pending"].includes(flow.state) ||
    (returnedFromGateway && flow.state === "ready");
  const showGatewayError = flow.state === "error" && returnedFromGateway;
  const showFailure = flow.state === "failed" && !retryFormOpen;
  const showForm = flow.state !== "success" && !processing && !showGatewayError && !showFailure;
  // Only block new payments: someone back from the provider must still see their result.
  const expired = secondsLeft === 0 && showForm;

  return (
    <main className={styles.page}>
      <CheckoutHeader />
      {!merchantId || !checkoutToken || expired ? (
        <section className={styles.messageCard}>
          <span className={styles.messageIcon} aria-hidden="true">!</span>
          <h1>{expired ? "Checkout link expired" : "Checkout link is incomplete"}</h1>
          <p>
            {expired
              ? "Ask the merchant to create a new checkout link and try again."
              : "Open the complete checkout link provided by the merchant."}
          </p>
        </section>
      ) : (
        <div className={styles.checkoutGrid}>
          <CheckoutOrderSummary session={session} secondsLeft={showForm ? secondsLeft : undefined} />
          <section className={styles.formCard}>
            {flow.state === "success" ? (
              <CheckoutStatusPanel
                view="success"
                status={flow.status}
                error={flow.error}
                canRefresh={false}
                onRefresh={() => void flow.refreshStatus()}
                onRetry={() => setRetryFormOpen(true)}
              />
            ) : processing ? (
              <CheckoutStatusPanel
                view="processing"
                status={flow.status}
                error={flow.error}
                canRefresh={flow.statusChecks >= 4}
                onRefresh={() => void flow.refreshStatus()}
                onRetry={() => setRetryFormOpen(true)}
              />
            ) : showGatewayError ? (
              <CheckoutStatusPanel
                view="error"
                status={flow.status}
                error={flow.error}
                canRefresh
                onRefresh={() => void flow.refreshStatus()}
                onRetry={() => setRetryFormOpen(true)}
              />
            ) : showFailure ? (
              <CheckoutStatusPanel
                view="failed"
                status={flow.status}
                error={flow.error}
                canRefresh={false}
                onRefresh={() => void flow.refreshStatus()}
                onRetry={() => setRetryFormOpen(true)}
              />
            ) : (
              <CheckoutPaymentForm
                isRetry={flow.state === "failed" || retryFormOpen}
                amountLabel={session.amount && session.currency
                  ? formatCheckoutAmount(session.amount, session.currency)
                  : undefined}
                error={flow.error}
                initialCustomer={customerForRetry}
                onSubmit={handlePayment}
              />
            )}
          </section>
        </div>
      )}
      <footer className={styles.footer}>Payments secured by <strong>Settlix</strong></footer>
    </main>
  );
}

function getCheckoutToken(
  params: ReturnType<typeof useSearchParams>,
  pathToken?: string,
) {
  return params.get("checkoutToken") ??
    params.get("token") ??
    params.get("guestToken") ??
    params.get("guest_token") ??
    params.get("checkout_token") ??
    pathToken ??
    "";
}
