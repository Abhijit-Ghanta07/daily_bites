import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ROUTES } from "@/lib/routes";
import type { PendingInvoicesSummary } from "@/types/dashboard";

type PendingInvoicesCardProps = {
  summary: PendingInvoicesSummary;
  loading?: boolean;
};

export function PendingInvoicesCard({
  summary,
  loading,
}: PendingInvoicesCardProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Pending Invoices</CardTitle>
        <CardDescription>
          {loading
            ? "Loading…"
            : `${summary.customerCount} customers have unpaid invoices`}
        </CardDescription>
      </CardHeader>
      <CardContent className="flex items-center justify-between">
        <span className="headline-sm text-on-surface">
          {loading ? "—" : summary.amountLabel}
        </span>
        <Link
          href={ROUTES.VENDOR.INVOICES}
          className={buttonVariants({ size: "sm" })}
        >
          View Invoices
        </Link>
      </CardContent>
    </Card>
  );
}
