"use client";

import { useEffect, useState } from "react";

/** Seconds until `expiresAt`, or undefined before mount or when there is no expiry. */
export function useSecondsLeft(expiresAt?: number) {
  const [secondsLeft, setSecondsLeft] = useState<number>();

  useEffect(() => {
    if (expiresAt === undefined) {
      setSecondsLeft(undefined);
      return;
    }
    const update = () =>
      setSecondsLeft(Math.max(0, Math.ceil((expiresAt - Date.now()) / 1000)));
    update();
    const timer = window.setInterval(update, 1000);
    return () => window.clearInterval(timer);
  }, [expiresAt]);

  return secondsLeft;
}
