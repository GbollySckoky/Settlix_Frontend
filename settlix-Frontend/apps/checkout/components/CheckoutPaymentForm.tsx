import { useState, type FormEvent } from "react";
import styles from "../app/page.module.css";
import type { CheckoutCustomer, PaymentGateway } from "../lib/checkout-api";

const gateways: { value: PaymentGateway; label: string }[] = [
  { value: "paystack", label: "Paystack" },
  { value: "flutterwave", label: "Flutterwave" },
  { value: "monnify", label: "Monnify" },
];

export default function CheckoutPaymentForm({
  isRetry,
  amountLabel,
  error,
  initialCustomer,
  onSubmit,
}: {
  isRetry: boolean;
  amountLabel?: string;
  error: string;
  initialCustomer: CheckoutCustomer | null;
  onSubmit: (customer: CheckoutCustomer, gateway: PaymentGateway) => void;
}) {
  const [gateway, setGateway] = useState<PaymentGateway>("paystack");

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const values = new FormData(event.currentTarget);
    onSubmit({
      firstName: String(values.get("firstName") ?? "").trim(),
      lastName: String(values.get("lastName") ?? "").trim(),
      email: String(values.get("email") ?? "").trim(),
      phone: String(values.get("phone") ?? "").trim(),
    }, gateway);
  }

  return (
    <>
      <div className={styles.formHeading}>
        <p className={styles.eyebrow}>{isRetry ? "RETRY PAYMENT" : "PAYMENT DETAILS"}</p>
        <h2>{isRetry ? "Try another provider" : "Complete your payment"}</h2>
        <p>Enter your contact details and choose how to process your card payment.</p>
      </div>
      {isRetry && (
        <p className={styles.inlineWarning}>
          Your previous attempt failed. Re-enter the same customer details; we’ll use the next eligible provider.
        </p>
      )}
      <form className={styles.form} onSubmit={submit}>
        <div className={styles.nameFields}>
          <label>
            First name
            <input name="firstName" autoComplete="given-name" required defaultValue={initialCustomer?.firstName} />
          </label>
          <label>
            Last name
            <input name="lastName" autoComplete="family-name" required defaultValue={initialCustomer?.lastName} />
          </label>
        </div>
        <label>
          Email address
          <input name="email" type="email" autoComplete="email" required defaultValue={initialCustomer?.email} placeholder="you@example.com" />
        </label>
        <label>
          Phone number
          <input name="phone" type="tel" autoComplete="tel" required defaultValue={initialCustomer?.phone} placeholder="+234 801 234 5678" />
        </label>
        {!isRetry && (
          <fieldset className={styles.providers}>
            <legend>Payment provider</legend>
            <div className={styles.providerOptions}>
              {gateways.map(({ value, label }) => (
                <label key={value} className={styles.providerOption}>
                  <input
                    type="radio"
                    name="gateway"
                    value={value}
                    checked={gateway === value}
                    onChange={() => setGateway(value)}
                  />
                  {label}
                </label>
              ))}
            </div>
          </fieldset>
        )}
        {error && <p className={styles.errorText} role="alert">{error}</p>}
        <button className={styles.primaryButton} type="submit">
          {amountLabel ? `Pay ${amountLabel}` : isRetry ? "Retry payment" : "Continue to payment"}
        </button>
      </form>
      <p className={styles.terms}>By continuing, you agree to complete this payment with the selected provider.</p>
    </>
  );
}
