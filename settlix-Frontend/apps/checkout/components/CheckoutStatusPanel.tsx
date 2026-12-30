import styles from "../app/page.module.css";

type StatusView = "success" | "processing" | "error" | "failed";

export default function CheckoutStatusPanel({
  view,
  status,
  error,
  canRefresh,
  onRefresh,
  onRetry,
}: {
  view: StatusView;
  status: string;
  error: string;
  canRefresh: boolean;
  onRefresh: () => void;
  onRetry: () => void;
}) {
  if (view === "success") {
    return (
      <div className={styles.resultState}>
        <span className={`${styles.resultIcon} ${styles.successIcon}`} aria-hidden="true">✓</span>
        <p className={styles.eyebrow}>PAYMENT STATUS</p>
        <h2>Payment confirmed</h2>
        <p>Your payment was successful. You can return to the merchant.</p>
        <button className={styles.primaryButton} type="button" onClick={() => window.history.back()}>
          Return to merchant
        </button>
      </div>
    );
  }

  if (view === "failed") {
    return (
      <div className={styles.resultState}>
        <span className={`${styles.resultIcon} ${styles.failureIcon}`} aria-hidden="true">!</span>
        <p className={styles.eyebrow}>PAYMENT STATUS</p>
        <h2>Payment wasn’t completed</h2>
        <p>{error || "You can retry with another eligible payment provider."}</p>
        <button className={styles.primaryButton} type="button" onClick={onRetry}>Try payment again</button>
      </div>
    );
  }

  if (view === "error") {
    return (
      <div className={styles.resultState}>
        <span className={`${styles.resultIcon} ${styles.failureIcon}`} aria-hidden="true">!</span>
        <p className={styles.eyebrow}>PAYMENT STATUS</p>
        <h2>We couldn’t confirm the payment yet</h2>
        <p>{error || "Your payment may still be processing. Check its saved status before trying again."}</p>
        <button className={styles.secondaryButton} type="button" onClick={onRefresh}>Check saved status</button>
      </div>
    );
  }

  return (
    <div className={styles.resultState}>
      <span className={styles.spinner} aria-hidden="true" />
      <p className={styles.eyebrow}>PAYMENT STATUS</p>
      <h2>Payment processing</h2>
      <p>{error || `Current status: ${status}. We’re checking the saved result.`}</p>
      {canRefresh && (
        <button className={styles.secondaryButton} type="button" onClick={onRefresh}>Check status again</button>
      )}
    </div>
  );
}
