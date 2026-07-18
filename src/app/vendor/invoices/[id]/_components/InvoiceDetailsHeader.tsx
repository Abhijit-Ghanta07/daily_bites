import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { ROUTES } from "@/lib/routes";
import { cn } from "@/lib/utils";
import { getInvoiceDueDate, isInvoiceOverdue } from "@/types/invoice";
import type { InvoiceDetail } from "@/types/invoice";

type DisplayStatus = "Paid" | "Unpaid" | "Overdue";

const STATUS_STYLES: Record<DisplayStatus, string> = {
  Paid: "bg-success-container text-on-success-container",
  Unpaid: "bg-muted text-on-surface-variant",
  Overdue: "bg-error-container text-on-error-container",
};

function formatDate(value: string) {
  return new Date(value).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

type InvoiceDetailsHeaderProps = {
  invoice: InvoiceDetail;
};

export function InvoiceDetailsHeader({ invoice }: InvoiceDetailsHeaderProps) {
  const displayStatus: DisplayStatus = isInvoiceOverdue(invoice)
    ? "Overdue"
    : invoice.status === "PAID"
      ? "Paid"
      : "Unpaid";

  return (
    <div className="flex items-center gap-3">
      <Link
        href={ROUTES.VENDOR.INVOICES}
        aria-label="Back to invoices"
        className={cn(buttonVariants({ variant: "ghost", size: "icon" }), "print:hidden")}
      >
        <ArrowLeft className="size-4" />
      </Link>

      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <h1 className="headline-lg-mobile truncate text-on-surface">
            {invoice.invoiceNumber}
          </h1>
          <span
            className={cn(
              "label-sm shrink-0 rounded-full px-2.5 py-1",
              STATUS_STYLES[displayStatus]
            )}
          >
            {displayStatus}
          </span>
        </div>
        <p className="body-sm text-on-surface-variant">
          Due {formatDate(getInvoiceDueDate(invoice))}
        </p>
      </div>
    </div>
  );
}
