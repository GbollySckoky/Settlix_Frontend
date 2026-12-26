import Link from "next/link";
import { PrivateRoutes } from "@/lib/constants/route";

export default function PaymentTabs({
  attempts = false,
}: {
  attempts?: boolean;
}) {
  const tabs = [
    {
      label: "Transactions",
      href: PrivateRoutes.payments,
      selected: !attempts,
    },
    {
      label: "Payment attempts",
      href: PrivateRoutes.paymentAttempts,
      selected: attempts,
    },
  ];

  return (
    <nav
      aria-label="Payment views"
      className="flex gap-5 border-b border-border px-5"
    >
      {tabs.map((tab) => (
        <Link
          key={tab.href}
          href={tab.href}
          aria-current={tab.selected ? "page" : undefined}
          className={`border-b-2 py-3 text-sm font-medium ${
            tab.selected
              ? "border-primary text-primary"
              : "border-transparent text-muted-foreground hover:text-foreground"
          }`}
        >
          {tab.label}
        </Link>
      ))}
    </nav>
  );
}
