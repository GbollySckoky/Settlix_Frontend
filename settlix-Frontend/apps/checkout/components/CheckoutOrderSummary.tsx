import styles from "../app/page.module.css";
import { formatCheckoutAmount, formatTimeLeft, type CheckoutSessionDetails } from "../lib/checkout-session";

export default function CheckoutOrderSummary({
  session,
  secondsLeft,
}: {
  session: CheckoutSessionDetails;
  secondsLeft?: number;
}) {
  const merchantName = session.merchantName ?? "Merchant";

  return (
    <section className={styles.summaryCard} aria-label="Order summary">
      <div className={styles.merchantIntro}>
        <span className={styles.merchantAvatar}>{merchantName[0]?.toUpperCase() ?? "M"}</span>
        <div>
          <p className={styles.eyebrow}>PAYING</p>
          <h1>{merchantName}</h1>
        </div>
      </div>
      <div className={styles.summaryDivider} />
      <p className={styles.eyebrow}>ORDER SUMMARY</p>
      <div className={styles.amount}>{formatCheckoutAmount(session.amount, session.currency)}</div>
      {session.reference && (
        <p className={styles.reference}>
          Reference <span>{session.reference}</span>
        </p>
      )}
      {secondsLeft !== undefined && (
        <div className={styles.expiryNote}>
          <span aria-hidden="true">◷</span>
          <p>This link expires in <strong>{formatTimeLeft(secondsLeft)}</strong></p>
        </div>
      )}
      <div className={styles.securityNote}>
        <span aria-hidden="true">✓</span>
        <p>You’ll enter your card details on the payment provider’s own page, not here.</p>
      </div>
    </section>
  );
}
