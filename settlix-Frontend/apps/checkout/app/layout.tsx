import type { Metadata } from "next";
import { ToastContainer } from "react-toastify";
import { geist, geistMono } from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: "Secure checkout | Settlix",
  description: "Complete your payment securely with Settlix.",
  referrer: "no-referrer",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geist.variable} ${geistMono.variable}`}>
      <body className="font-sans">
        {children}
        <ToastContainer position="top-right" autoClose={5000} limit={3} />
      </body>
    </html>
  );
}
