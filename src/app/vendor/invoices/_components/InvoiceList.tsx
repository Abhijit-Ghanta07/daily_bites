import { cn } from "@/lib/utils";
import type { Invoice } from "@/types/invoice";
import { InvoiceListItem } from "./InvoiceListItem";

type InvoiceListProps = {
  invoices: Invoice[];
};

export function InvoiceList({ invoices }: InvoiceListProps) {
  if (invoices.length === 0) {
    return (
      <p className="body-sm rounded-lg border border-border bg-card p-4 text-center text-on-surface-variant">
        No invoices match your filters.
      </p>
    );
  }

  return (
    <div className="rounded-lg border border-border bg-card">
      {invoices.map((invoice, index) => (
        <div
          key={invoice.id}
          className={cn(
            index < invoices.length - 1 && "border-b border-border"
          )}
        >
          <InvoiceListItem invoice={invoice} />
        </div>
      ))}
    </div>
  );
}
