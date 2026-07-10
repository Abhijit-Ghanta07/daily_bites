import { cn } from "@/lib/utils";
import type { Invoice, InvoiceStatus } from "@/types/invoice";

const STATUS_STYLES: Record<InvoiceStatus, string> = {
  Paid: "bg-secondary-container text-on-secondary-container",
  Unpaid: "bg-muted text-on-surface-variant",
  Overdue: "bg-error-container text-on-error-container",
};

function formatCurrency(amount: number) {
  return `₹${amount.toLocaleString("en-IN")}`;
}

type InvoiceListItemProps = {
  invoice: Invoice;
};

export function InvoiceListItem({ invoice }: InvoiceListItemProps) {
  return (
    <div className="flex items-center justify-between gap-3 p-4">
      <div className="min-w-0">
        <p className="body-md text-on-surface">{invoice.customerName}</p>
        <p className="body-sm text-on-surface-variant">
          {invoice.invoiceNumber} • Due {invoice.dueDate}
        </p>
      </div>
      <div className="flex shrink-0 flex-col items-end gap-1">
        <span className="body-md text-on-surface">
          {formatCurrency(invoice.amount)}
        </span>
        <span
          className={cn(
            "label-sm rounded-full px-2.5 py-1",
            STATUS_STYLES[invoice.status]
          )}
        >
          {invoice.status}
        </span>
      </div>
    </div>
  );
}
