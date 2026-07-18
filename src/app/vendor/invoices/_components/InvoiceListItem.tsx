import { cn } from "@/lib/utils";
import type { Invoice } from "@/types/invoice";
import { getInvoiceDueDate, isInvoiceOverdue } from "@/types/invoice";

type DisplayStatus = "Paid" | "Unpaid" | "Overdue";

const STATUS_STYLES: Record<DisplayStatus, string> = {
  Paid: "bg-secondary-container text-on-secondary-container",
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

type InvoiceListItemProps = {
  invoice: Invoice;
};

export function InvoiceListItem({ invoice }: InvoiceListItemProps) {
  const displayStatus: DisplayStatus = isInvoiceOverdue(invoice)
    ? "Overdue"
    : invoice.status === "PAID"
      ? "Paid"
      : "Unpaid";

  return (
    <div className="flex items-center justify-between gap-3 p-4">
      <div className="min-w-0">
        <p className="body-md text-on-surface">{invoice.customerName}</p>
        <p className="body-sm text-on-surface-variant">
          {invoice.invoiceNumber} • Due {formatDate(getInvoiceDueDate(invoice))}
        </p>
      </div>
      <div className="flex shrink-0 flex-col items-end gap-1">
        <span className="body-md text-on-surface">
          {formatCurrency(invoice.totalAmount)}
        </span>
        <span
          className={cn(
            "label-sm rounded-full px-2.5 py-1",
            STATUS_STYLES[displayStatus]
          )}
        >
          {displayStatus}
        </span>
      </div>
    </div>
  );
}
