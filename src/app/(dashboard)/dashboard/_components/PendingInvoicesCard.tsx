import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { PENDING_INVOICES } from "@/lib/mock-data/dashboard";
import { ROUTES } from "@/lib/routes";

export function PendingInvoicesCard() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Pending Invoices</CardTitle>
        <CardDescription>
          {PENDING_INVOICES.customerCount} customers have unpaid invoices
        </CardDescription>
      </CardHeader>
      <CardContent className="flex items-center justify-between">
        <span className="headline-sm text-on-surface">
          {PENDING_INVOICES.amountLabel}
        </span>
        <Link
          href={ROUTES.INVOICES}
          className={buttonVariants({ size: "sm" })}
        >
          View Invoices
        </Link>
      </CardContent>
    </Card>
  );
}
