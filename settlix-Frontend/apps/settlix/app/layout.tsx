import type { Metadata } from "next";
import { geist, geistMono } from "@/app/fonts";
import "@/app/globals.css";
import Providers from "@/lib/provider/Providers";

export const metadata: Metadata = {
  title: "Settlix Admin App",
  description:
    "Settlix Admin Portal for managing payments, merchants, refunds, settlements, and platform operations.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geist.variable} ${geistMono.variable}`}>
      <body className="font-sans">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
