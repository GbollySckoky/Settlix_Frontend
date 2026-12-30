"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { toast } from "react-toastify";
import {
  checkoutRedirectUrl,
  getCheckoutPaymentStatus,
  initializeCheckoutPayment,
  paymentStatus,
  retryCheckoutPayment,
  verifyCheckoutPayment,
  type CheckoutCustomer,
  type PaymentGateway,
  type PaymentMethod,
} from "../lib/checkout-api";
import { isFailedPayment, isSuccessfulPayment } from "../lib/checkout-session";
import {
  clearPendingCheckoutAttempt,
  readPendingCheckoutAttempt,
  savePendingCheckoutAttempt,
} from "../lib/pending-attempt";

export type CheckoutFlowState =
  | "ready"
  | "submitting"
  | "verifying"
  | "pending"
  | "success"
  | "failed"
  | "error";

export function useCheckoutFlow({
  merchantId,
  checkoutToken,
  returnedFromGateway,
}: {
  merchantId: string;
  checkoutToken: string;
  returnedFromGateway: boolean;
}) {
  const [state, setState] = useState<CheckoutFlowState>("ready");
  const [status, setStatus] = useState("pending");
  const [error, setError] = useState("");
  const [statusChecks, setStatusChecks] = useState(0);
  const handledReturnToken = useRef("");

  const applyStatus = useCallback((nextStatus: string) => {
    setStatus(nextStatus);
    if (isSuccessfulPayment(nextStatus)) {
      clearPendingCheckoutAttempt();
      setState("success");
      notify("success", "Payment confirmed.");
    } else if (isFailedPayment(nextStatus)) {
      clearPendingCheckoutAttempt();
      setState("failed");
      notify("error", "Payment wasn’t completed. Please try again.");
    } else {
      setState("pending");
    }
  }, []);

  const checkSavedStatus = useCallback(async () => {
    const response = await getCheckoutPaymentStatus(merchantId, checkoutToken);
    const nextStatus = paymentStatus(response);
    applyStatus(nextStatus);
    return nextStatus;
  }, [applyStatus, checkoutToken, merchantId]);

  const followRedirectOrStatus = useCallback((response: Parameters<typeof paymentStatus>[0]) => {
    const redirect = checkoutRedirectUrl(response);
    if (redirect) {
      const parsedUrl = new URL(redirect, window.location.href);
      if (parsedUrl.protocol !== "https:" && parsedUrl.protocol !== "http:") {
        throw new Error("The payment provider returned an invalid redirect URL.");
      }
      savePendingCheckoutAttempt({ merchantId, checkoutToken });
      window.location.assign(parsedUrl.toString());
      return;
    }
    applyStatus(paymentStatus(response));
  }, [applyStatus, checkoutToken, merchantId]);

  const initializePayment = useCallback(async (
    customer: CheckoutCustomer,
    paymentGateway: PaymentGateway,
    paymentMethod: PaymentMethod = "card",
  ) => {
    setError("");
    setState("submitting");
    try {
      const response = await initializeCheckoutPayment(merchantId, {
        checkoutToken,
        customer,
        paymentMethod,
        paymentGateway,
      });
      followRedirectOrStatus(response);
    } catch (requestError) {
      setState("error");
      const message = errorMessage(requestError);
      setError(message);
      notify("error", message);
    }
  }, [checkoutToken, followRedirectOrStatus, merchantId]);

  const retryPayment = useCallback(async (
    customer: CheckoutCustomer,
    paymentMethod: PaymentMethod = "card",
  ) => {
    setError("");
    setState("submitting");
    try {
      const response = await retryCheckoutPayment(merchantId, {
        checkoutToken,
        customer,
        paymentMethod,
      });
      followRedirectOrStatus(response);
    } catch (requestError) {
      setState("failed");
      const message = errorMessage(requestError);
      setError(message);
      notify("error", message);
    }
  }, [checkoutToken, followRedirectOrStatus, merchantId]);

  const refreshStatus = useCallback(async () => {
    setError("");
    try {
      await checkSavedStatus();
    } catch (requestError) {
      const message = errorMessage(requestError);
      setError(message);
      notify("error", message);
    }
  }, [checkSavedStatus]);

  useEffect(() => {
    const pendingAttempt = readPendingCheckoutAttempt();
    const returnedToThisAttempt = pendingAttempt?.merchantId === merchantId &&
      pendingAttempt.checkoutToken === checkoutToken;
    if (!merchantId || !checkoutToken || (!returnedFromGateway && !returnedToThisAttempt)) return;
    if (handledReturnToken.current === checkoutToken) return;
    handledReturnToken.current = checkoutToken;

    let active = true;
    async function verifyAndReadStatus() {
      setState("verifying");
      setError("");
      try {
        await verifyCheckoutPayment(merchantId, checkoutToken);
        if (!active) return;

        let nextStatus = await checkSavedStatus();
        for (let attempt = 0; attempt < 4; attempt += 1) {
          if (!active || isSuccessfulPayment(nextStatus) || isFailedPayment(nextStatus)) return;
          await wait(1800);
          if (!active) return;
          nextStatus = await checkSavedStatus();
          setStatusChecks(attempt + 1);
        }
      } catch (requestError) {
        if (!active) return;
        setState("error");
        const message = errorMessage(requestError);
        setError(message);
        notify("error", message);
      }
    }

    void verifyAndReadStatus();
    return () => {
      active = false;
      // Let a remount (React Strict Mode) start the check again.
      handledReturnToken.current = "";
    };
  }, [checkSavedStatus, checkoutToken, merchantId, returnedFromGateway]);

  return {
    state,
    status,
    error,
    statusChecks,
    initializePayment,
    retryPayment,
    refreshStatus,
  };
}

function errorMessage(error: unknown) {
  return error instanceof Error
    ? error.message
    : "We couldn’t complete that payment request.";
}

// Using the message as the ID stops repeated status checks from stacking the same toast.
function notify(type: "success" | "error", message: string) {
  toast[type](message, { toastId: message });
}

function wait(milliseconds: number) {
  return new Promise<void>((resolve) => window.setTimeout(() => resolve(), milliseconds));
}

