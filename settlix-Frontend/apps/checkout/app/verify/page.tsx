import { Suspense } from "react";
import CheckoutVerificationClient from "../../components/CheckoutVerificationClient";
import styles from "../page.module.css";

function VerificationLoading() {
  return <main className={styles.page}><p className={styles.loading}>Verifying your payment…</p></main>;
}

export default function VerifyPage() {
  return (
    <Suspense fallback={<VerificationLoading />}>
      <CheckoutVerificationClient />
    </Suspense>
  );
}
