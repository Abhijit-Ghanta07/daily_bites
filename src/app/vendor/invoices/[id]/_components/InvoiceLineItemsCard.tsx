import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { buildInvoiceLineItems } from "@/lib/invoice-line-items";
import type { InvoiceDetail } from "@/types/invoice";

function formatCurrency(amount: number) {
  return `₹${amount.toLocaleString("en-IN")}`;
}

function formatDate(value: string) {
  return new Date(value).toLocaleDateString("en-IN", { day: "numeric", month: "short" });
}

type InvoiceLineItemsCardProps = {
  invoice: InvoiceDetail;
};

export function InvoiceLineItemsCard({ invoice }: InvoiceLineItemsCardProps) {
  const rows = buildInvoiceLineItems(invoice);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Items</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-3">
        <div className="label-sm grid grid-cols-[1fr_2fr_auto] gap-2 px-1 text-on-surface-variant">
          <span>Date</span>
          <span>Item</span>
          <span className="text-right">Price</span>
        </div>

        {rows.length === 0 ? (
          <p className="body-sm py-3 text-on-surface-variant">No line items on this invoice.</p>
        ) : (
          <div className="flex flex-col gap-2.5">
            {rows.map((row) => (
              <div
                key={row.key}
                className="grid grid-cols-[1fr_2fr_auto] items-center gap-2 rounded-lg border border-border p-3"
              >
                <span className="body-sm text-on-surface-variant">
                  {row.date ? formatDate(row.date) : "—"}
                </span>
                <span className="body-sm flex flex-wrap items-center gap-1.5 text-on-surface">
                  {row.label}
                  {row.type === "EXTRA_MEAL" && <Badge variant="warning">Extra</Badge>}
                </span>
                <span className="body-sm text-right text-on-surface">
                  {formatCurrency(row.price)}
                </span>
              </div>
            ))}
          </div>
        )}

        <div className="mt-1 flex items-center justify-between border-t border-border pt-3">
          <span className="label-md text-on-surface">Total</span>
          <span className="headline-sm text-on-surface">{formatCurrency(invoice.totalAmount)}</span>
        </div>
      </CardContent>
    </Card>
  );
}
