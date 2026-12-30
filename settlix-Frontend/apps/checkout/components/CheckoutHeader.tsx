import styles from "../app/page.module.css";

export default function CheckoutHeader() {
  return (
    <header className={styles.header}>
      <a className={styles.brand} href="/checkout" aria-label="Settlix checkout home">
        <svg aria-hidden="true" width="32" height="34" viewBox="0 0 32 34" fill="none">
          <path fill="var(--primary-light)" d="M9 2H32L25 12H2Z" />
          <path fill="var(--primary-hover)" d="M2 14H25L30 21H7Z" />
          <path fill="var(--primary-light)" d="M7 23H30L23 33H0Z" />
        </svg>
        Settlix
      </a>
      <div className={styles.secureLabel}>
        <svg
          aria-hidden="true"
          width="17"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinejoin="round"
        >
          <path d="M12 2 3 6v5q0 7 9 11 9-4 9-11V6zM8 12l3 3 5-6" />
        </svg>
        Secure checkout
      </div>
    </header>
  );
}
