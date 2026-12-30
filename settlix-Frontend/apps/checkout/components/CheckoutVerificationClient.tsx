"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import CheckoutHeader from "./CheckoutHeader";
import CheckoutOrderSummary from "./CheckoutOrderSummary";
import CheckoutPaymentForm from "./CheckoutPaymentForm";
import CheckoutStatusPanel from "./CheckoutStatusPanel";
import styles from "../app/page.module.css";
import type { CheckoutCustomer, PaymentGateway } from "../lib/checkout-api";
import { formatCheckoutAmount, readCheckoutSession } from "../lib/checkout-session";
import { readPendingCheckoutAttempt } from "../lib/pending-attempt";
import { useCheckoutFlow } from "../hooks/useCheckoutFlow";
import { useSecondsLeft } from "../hooks/useSecondsLeft";

export default function CheckoutVerificationClient() {
  const params = useSearchParams();
  const [pendingAttempt, setPendingAttempt] = useState<ReturnType<typeof readPendingCheckoutAttempt>>();
  const [storageLoaded, setStorageLoaded] = useState(false);
  const [retryFormOpen, setRetryFormOpen] = useState(false);
  const [retryCustomer, setRetryCustomer] = useState<CheckoutCustomer | null>(null);

  useEffect(() => {
    setPendingAttempt(readPendingCheckoutAttempt());
    setStorageLoaded(true);
  }, []);

  const checkoutToken =
    params.get("checkoutToken") ??
    params.get("token") ??
    pendingAttempt?.checkoutToken ??
    "";
  const session = readCheckoutSession(checkoutToken);
  const merchantId =
    params.get("merchantId") ??
    params.get("merchant_id") ??
    pendingAttempt?.merchantId ??
    session.merchantId ??
    "";
  const flow = useCheckoutFlow({
    merchantId,
    checkoutToken,
    returnedFromGateway: true,
  });

  function retryPayment(customer: CheckoutCustomer, _gateway: PaymentGateway) {
    setRetryCustomer(customer);
    void flow.retryPayment(customer);
  }

  const secondsLeft = useSecondsLeft(session.expiresAt);
  const showRetryForm = flow.state === "failed" && retryFormOpen;
  const flowIsTerminal = flow.state === "success" || flow.state === "failed" || flow.state === "error";

  return (
    <main className={styles.page}>
      <CheckoutHeader />
      {!storageLoaded ? (
        <section className={styles.messageCard} role="status">
          <span className={styles.spinner} aria-hidden="true" />
          <h1>Checking your payment</h1>
          <p>This usually takes a few seconds.</p>
        </section>
      ) : !merchantId || !checkoutToken ? (
        <section className={styles.messageCard}>
          <span className={styles.messageIcon} aria-hidden="true">!</span>
          <h1>Payment return could not be verified</h1>
          <p>Open the original checkout link again, or return to the merchant for help.</p>
        </section>
      ) : showRetryForm && secondsLeft === 0 ? (
        <section className={styles.messageCard}>
          <span className={styles.messageIcon} aria-hidden="true">!</span>
          <h1>Checkout link expired</h1>
          <p>Ask the merchant to create a new checkout link and try again.</p>
        </section>
      ) : (
        <div className={styles.checkoutGrid}>
          <CheckoutOrderSummary session={session} secondsLeft={showRetryForm ? secondsLeft : undefined} />
          <section className={styles.formCard}>
            {showRetryForm ? (
              <CheckoutPaymentForm
                isRetry
                amountLabel={session.amount && session.currency
                  ? formatCheckoutAmount(session.amount, session.currency)
                  : undefined}
                error={flow.error}
                initialCustomer={retryCustomer}
                onSubmit={retryPayment}
              />
            ) : (
              <CheckoutStatusPanel
                view={flow.state === "success"
                  ? "success"
                  : flow.state === "failed"
                    ? "failed"
                    : flow.state === "error"
                      ? "error"
                      : "processing"}
                status={flow.status}
                error={flow.error}
                canRefresh={flow.statusChecks >= 4 || flowIsTerminal}
                onRefresh={() => void flow.refreshStatus()}
                onRetry={() => setRetryFormOpen(true)}
              />
            )}
          </section>
        </div>
      )}
      <footer className={styles.footer}>Payments secured by <strong>Settlix</strong></footer>
    </main>
  );
}
