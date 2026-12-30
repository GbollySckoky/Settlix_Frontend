const storageKey = "settlix.checkout.pendingAttempt";
const maxAgeMs = 20 * 60 * 1000;

export type PendingCheckoutAttempt = {
  merchantId: string;
  checkoutToken: string;
};

export function savePendingCheckoutAttempt(attempt: PendingCheckoutAttempt) {
  try {
    window.sessionStorage.setItem(storageKey, JSON.stringify({
      ...attempt,
      startedAt: Date.now(),
    }));
  } catch {
    // The checkout return URL may still carry the attempt details.
  }
}

export function readPendingCheckoutAttempt(): PendingCheckoutAttempt | undefined {
  try {
    const raw = window.sessionStorage.getItem(storageKey);
    if (!raw) return undefined;

    const saved = JSON.parse(raw) as Record<string, unknown>;
    const isRecent = typeof saved.startedAt === "number" &&
      Date.now() - saved.startedAt < maxAgeMs;
    const hasIdentifiers = typeof saved.merchantId === "string" &&
      typeof saved.checkoutToken === "string";

    if (!isRecent || !hasIdentifiers) {
      window.sessionStorage.removeItem(storageKey);
      return undefined;
    }

    return {
      merchantId: saved.merchantId as string,
      checkoutToken: saved.checkoutToken as string,
    };
  } catch {
    return undefined;
  }
}

export function clearPendingCheckoutAttempt() {
  try {
    window.sessionStorage.removeItem(storageKey);
  } catch {
    // Server status remains authoritative if browser storage is unavailable.
  }
}
