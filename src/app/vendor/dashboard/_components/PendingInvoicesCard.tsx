import Link from "next/link";

import {
  Card,
  CardAction,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { ROUTES } from "@/lib/routes";
import { cn } from "@/lib/utils";
import type { Invoice, InvoiceStatus } from "@/types/invoice";
import { formatInvoiceStatus, getInvoiceDueDate, isInvoiceOverdue } from "@/types/invoice";

const STATUS_STYLES: Record<InvoiceStatus, string> = {
  GENERATED: "bg-primary-container/15 text-primary",
  UNPAID: "bg-muted text-on-surface-variant",
  OVERDUE: "bg-error-container text-on-error-container",
  PAID: "bg-success-container text-on-success-container",
};

function formatCurrency(amount: number) {
  return `₹${amount.toLocaleString("en-IN")}`;
}

function formatDueDate(value: string) {
  return new Date(value).toLocaleDateString("en-IN", { day: "numeric", month: "short" });
}

type PendingInvoicesCardProps = {
  invoices: Invoice[];
  loading?: boolean;
};

export function PendingInvoicesCard({ invoices, loading }: PendingInvoicesCardProps) {
  // Overdue invoices need action first; among the rest, whatever's due
  // soonest floats to the top.
  const sorted = [...invoices].sort((a, b) => {
    const aOverdue = isInvoiceOverdue(a);
    const bOverdue = isInvoiceOverdue(b);
    if (aOverdue !== bOverdue) return aOverdue ? -1 : 1;
    return (
      new Date(getInvoiceDueDate(a)).getTime() - new Date(getInvoiceDueDate(b)).getTime()
    );
  });

  return (
    <Card>
      <CardHeader>
        <CardTitle>Pending Invoices</CardTitle>
        <CardAction>
          <Link href={ROUTES.VENDOR.INVOICES} className="label-md text-primary">
            View all
          </Link>
        </CardAction>
      </CardHeader>
      <CardContent>
        {loading ? (
          <div className="flex flex-col gap-1">
            {Array.from({ length: 3 }).map((_, index) => (
              <div key={index} className="flex items-center justify-between gap-3 px-2 py-2.5">
                <div className="flex flex-col gap-1.5">
                  <Skeleton className="h-4 w-24" />
                  <Skeleton className="h-3 w-32" />
                </div>
                <Skeleton className="h-5 w-16 rounded-full" />
              </div>
            ))}
          </div>
        ) : sorted.length === 0 ? (
          <p className="body-sm text-on-surface-variant">All invoices are paid up.</p>
        ) : (
          <div className="flex max-h-64 flex-col gap-1 overflow-y-auto pr-1">
            {sorted.map((invoice) => {
              return (
                <div
                  key={invoice.id}
                  className="flex items-center justify-between gap-3 rounded-md px-2 py-2.5"
                >
                  <div className="min-w-0">
                    <Link
                      href={ROUTES.VENDOR.CUSTOMER_DETAILS(String(invoice.customerId))}
                      className="body-sm block truncate text-on-surface hover:text-primary hover:underline"
                    >
                      {invoice.customerName}
                    </Link>
                    <p className="label-sm text-on-surface-variant">
                      <Link
                        href={ROUTES.VENDOR.INVOICE_DETAILS(String(invoice.id))}
                        className="hover:text-primary hover:underline"
                      >
                        {invoice.invoiceNumber}
                      </Link>
                      {" "}• Due {formatDueDate(getInvoiceDueDate(invoice))}
                    </p>
                  </div>
                  <div className="flex shrink-0 items-center gap-2">
                    <span className="body-sm text-on-surface">
                      {formatCurrency(invoice.totalAmount)}
                    </span>
                    <span
                      className={cn(
                        "label-sm rounded-full px-2 py-0.5",
                        STATUS_STYLES[invoice.status]
                      )}
                    >
                      {formatInvoiceStatus(invoice.status)}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
