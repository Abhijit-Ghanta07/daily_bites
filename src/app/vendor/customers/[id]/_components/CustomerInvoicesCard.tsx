import Link from "next/link";

import { Card, CardAction, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ROUTES } from "@/lib/routes";
import { cn } from "@/lib/utils";
import { getInvoiceDueDate, isInvoiceOverdue } from "@/types/invoice";
import type { CustomerInvoice } from "../_query/customer-details-api";

type DisplayStatus = "Paid" | "Unpaid" | "Overdue";

const STATUS_STYLES: Record<DisplayStatus, string> = {
  Paid: "bg-success-container text-on-success-container",
  Unpaid: "bg-muted text-on-surface-variant",
  Overdue: "bg-error-container text-on-error-container",
};

function formatCurrency(amount: number) {
  return `₹${amount.toLocaleString("en-IN")}`;
}

function formatDate(value: string) {
  return new Date(value).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

type CustomerInvoicesCardProps = {
  invoices: CustomerInvoice[];
  loading?: boolean;
};

export function CustomerInvoicesCard({ invoices, loading }: CustomerInvoicesCardProps) {
  const sorted = [...invoices].sort(
    (a, b) => new Date(b.periodEnd).getTime() - new Date(a.periodEnd).getTime()
  );

  return (
    <Card>
      <CardHeader>
        <CardTitle>Invoices</CardTitle>
        <CardAction>
          <Link href={ROUTES.VENDOR.INVOICES} className="label-md text-primary">
            View all
          </Link>
        </CardAction>
      </CardHeader>
      <CardContent className="flex flex-col gap-1">
        {loading ? (
          <p className="body-sm text-on-surface-variant">Loading…</p>
        ) : sorted.length === 0 ? (
          <p className="body-sm text-on-surface-variant">No invoices yet.</p>
        ) : (
          <div className="flex max-h-64 flex-col gap-1 overflow-y-auto pr-1">
            {sorted.map((invoice) => {
              const displayStatus: DisplayStatus = isInvoiceOverdue(invoice)
                ? "Overdue"
                : invoice.status === "PAID"
                  ? "Paid"
                  : "Unpaid";

              return (
                <Link
                  key={invoice.id}
                  href={ROUTES.VENDOR.INVOICE_DETAILS(String(invoice.id))}
                  className="flex items-center justify-between gap-3 rounded-md px-2 py-2.5 hover:bg-accent"
                >
                  <div className="min-w-0">
                    <p className="body-sm text-on-surface">{invoice.invoiceNumber}</p>
                    <p className="label-sm text-on-surface-variant">
                      Due {formatDate(getInvoiceDueDate(invoice))}
                    </p>
                  </div>
                  <div className="flex shrink-0 items-center gap-2">
                    <span className="body-sm text-on-surface">
                      {formatCurrency(invoice.totalAmount)}
                    </span>
                    <span
                      className={cn(
                        "label-sm rounded-full px-2 py-0.5",
                        STATUS_STYLES[displayStatus]
                      )}
                    >
                      {displayStatus}
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
