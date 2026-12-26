import { useState } from "react";
import { PrivateRoutes } from "@/lib/constants/route";
import useMerchantMembers from "@/lib/hook/useMerchantMembers";
import useMerchantTransactions from "@/lib/hook/useMerchantTransactions";
import type { MerchantActivityProps } from "@/lib/interface/merchant-interface";
import RelatedRecords from "@/app/features/overview/_components/RelatedRecords";
import AccessControl from "@/app/features/overview/_components/AccessControl";
import {
  dateTime,
  recordLink,
} from "@/app/features/overview/_components/RecordView";
export default function MerchantActivity({ merchant }: MerchantActivityProps) {
  const [membersPage, setMembersPage] = useState(1);
  const [paymentsPage, setPaymentsPage] = useState(1);
  const members = useMerchantMembers(merchant.id, { page: membersPage });
  const transactions = useMerchantTransactions(merchant.id, {
    page: paymentsPage,
  });
  return (
    <>
      <AccessControl
        kind="merchant"
        id={merchant.id}
        name={merchant.businessName}
        suspended={merchant.status === "SUSPENDED"}
      />
      <RelatedRecords
        title="Members"
        query={members}
        onPageChange={setMembersPage}
        columns={["User ID", "Role", "Joined", "Membership ID"]}
        cells={(m) => [
          recordLink(PrivateRoutes.merchantUsers, m.userId),
          m.role,
          dateTime(m.createdAt),
          m.id,
        ]}
      />
      <RelatedRecords
        title="Transactions"
        query={transactions}
        onPageChange={setPaymentsPage}
        columns={[
          "Reference",
          "Amount",
          "Status",
          "Gateway",
          "Created",
          "Customer ID",
        ]}
        cells={(p) => [
          recordLink(PrivateRoutes.payments, p.id, p.reference),
          p.currency + " " + p.amount,
          p.status,
          p.paymentGateway,
          dateTime(p.createdAt),
          recordLink(PrivateRoutes.users, p.customerId),
        ]}
      />
    </>
  );
}
