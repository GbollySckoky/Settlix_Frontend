import { useState } from "react";
import usePaymentAttempts from "@/lib/hook/usePaymentAttempts";
import type { Payment } from "@/lib/interface/payment-interface";
import RelatedRecords from "@/app/features/overview/_components/RelatedRecords";
import { dateTime } from "@/app/features/overview/_components/RecordView";
export default function PaymentHistory({ id }: Pick<Payment, "id">) {
  const [page, setPage] = useState(1);
  const query = usePaymentAttempts(id, { page });
  return (
    <RelatedRecords
      title="Payment attempts"
      query={query}
      onPageChange={setPage}
      columns={[
        "Attempt",
        "Status",
        "Gateway",
        "Method",
        "Reference",
        "Provider reference",
        "Failure code",
        "Created",
        "Completed",
        "Attempt ID",
      ]}
      cells={(a) => [
        a.attemptNumber,
        a.status,
        a.paymentGateway,
        a.paymentMethod ?? "—",
        a.reference,
        a.providerReference ?? "—",
        a.failureCode ?? "—",
        dateTime(a.createdAt),
        dateTime(a.completedAt),
        a.id,
      ]}
    />
  );
}
