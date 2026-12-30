import styles from "../app/page.module.css";

export default function CheckoutHeader() {
  return (
    <header className={styles.header}>
      <a className={styles.brand} href="/checkout" aria-label="Settlix checkout home">
        <span className={styles.brandMark} aria-hidden="true">S</span>
        <span>Settlix<span className={styles.brandLight}> checkout</span></span>
      </a>
      <div className={styles.secureLabel}>
        <span aria-hidden="true">⌑</span>
        Secure checkout
      </div>
    </header>
  );
}
