import type { Metadata } from "next";
import localFont from "next/font/local";
import "@/app/globals.css";
import Providers from "@/lib/provider/Providers";


export const metadata: Metadata = {
  title: "Settlix Merchant Portal",
  description: "Manage your Settlix merchant account and payments.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
