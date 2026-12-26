"use client";

import type { ReactNode } from "react";
import { ToastContainer } from "react-toastify";

export default function Providers({ children }: { children: ReactNode }) {
  return (
    <>
      {children}
      <ToastContainer position="top-right" autoClose={3000} limit={3} />
    </>
  );
}
