import styles from "../app/page.module.css";
import { formatCheckoutAmount, type CheckoutSessionDetails } from "../lib/checkout-session";

export default function CheckoutOrderSummary({ session }: { session: CheckoutSessionDetails }) {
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
      <div className={styles.expiryNote}>
        <span aria-hidden="true">◷</span>
        This checkout link is valid for 15 minutes.
      </div>
      <div className={styles.securityNote}>
        <span aria-hidden="true">✓</span>
        <p>Your payment details are handled securely by the selected payment provider.</p>
      </div>
    </section>
  );
}
