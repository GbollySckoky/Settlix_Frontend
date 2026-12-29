import type { MerchantPayment } from "@/lib/interfaces/merchant-interface";

export default function PaymentMetadataCard({
  metadata,
}: {
  metadata: MerchantPayment["metadata"];
}) {
  if (!metadata || Object.keys(metadata).length === 0) return null;

  return (
    <section className="rounded-xl border border-border bg-card p-5 shadow-xs">
      <h2 className="font-semibold">Metadata</h2>
      <pre className="mt-3 overflow-x-auto rounded-lg bg-muted p-4 text-xs leading-6">
        {JSON.stringify(metadata, null, 2)}
      </pre>
    </section>
  );
}
