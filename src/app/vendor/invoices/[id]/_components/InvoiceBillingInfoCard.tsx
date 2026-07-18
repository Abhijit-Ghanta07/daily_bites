import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { InvoiceDetail } from "@/types/invoice";

function formatDate(value: string) {
  return new Date(value).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

type InvoiceBillingInfoCardProps = {
  invoice: InvoiceDetail;
};

export function InvoiceBillingInfoCard({ invoice }: InvoiceBillingInfoCardProps) {
  const contactLine = [invoice.customer.phone, invoice.customer.email, invoice.customer.address]
    .filter((field): field is string => Boolean(field))
    .join(" · ");

  return (
    <Card>
      <CardHeader>
        <CardTitle>Billed To</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-3">
        <div>
          <p className="body-md text-on-surface">{invoice.customer.name}</p>
          {contactLine && <p className="body-sm text-on-surface-variant">{contactLine}</p>}
        </div>

        <div className="flex items-center justify-between gap-3 border-t border-border pt-3">
          <div>
            <p className="label-sm text-on-surface-variant">Billing Period</p>
            <p className="body-sm text-on-surface">
              {formatDate(invoice.periodStart)} – {formatDate(invoice.periodEnd)}
            </p>
          </div>
          <div className="text-right">
            <p className="label-sm text-on-surface-variant">Generated</p>
            <p className="body-sm text-on-surface">{formatDate(invoice.createdAt)}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
