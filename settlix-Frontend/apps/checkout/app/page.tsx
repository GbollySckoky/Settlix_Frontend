import { Suspense } from "react";
import CheckoutPageClient from "../components/CheckoutPageClient";
import styles from "./page.module.css";

function CheckoutLoading() {
  return <main className={styles.page}><p className={styles.loading}>Preparing secure checkout…</p></main>;
}

export default function CheckoutPage() {
  return (
    <Suspense fallback={<CheckoutLoading />}>
      <CheckoutPageClient />
    </Suspense>
  );
}
