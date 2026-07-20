import Link from "next/link";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  CUSTOMER_STATUS_LABELS,
  CUSTOMER_STATUS_STYLES,
  DIET_PREFERENCE_LABELS,
  DIET_PREFERENCE_STYLES,
} from "@/lib/customer-display";
import { ROUTES } from "@/lib/routes";
import { cn } from "@/lib/utils";
import type { Customer } from "@/types/customer";
import type { Delivery } from "@/types/delivery";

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

function formatTime(value: string) {
  return new Date(value).toLocaleTimeString("en-IN", { hour: "numeric", minute: "2-digit" });
}

type DeliveryInfoCardProps = {
  delivery: Delivery;
  // The full profile loads separately (the delivery log's own customer
  // relation only carries flat contact fields) — undefined while it's still
  // loading, so the card just shows less until it arrives.
  customer?: Customer;
};

export function DeliveryInfoCard({ delivery, customer }: DeliveryInfoCardProps) {
  const whatsapp =
    customer?.whatsappNumber && customer.whatsappNumber !== customer.phone
      ? customer.whatsappNumber
      : null;
  const contactLine = [
    delivery.customerPhone,
    whatsapp ? `WA: ${whatsapp}` : null,
    delivery.customerEmail,
    delivery.address,
  ]
    .filter((field): field is string => Boolean(field))
    .join(" · ");

  return (
    <Card>
      <CardHeader>
        <CardTitle>Customer & Delivery Info</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-3">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <Link
              href={ROUTES.VENDOR.CUSTOMER_DETAILS(String(delivery.customerId))}
              className="body-md text-on-surface hover:text-primary hover:underline"
            >
              {delivery.customerName}
            </Link>
            {customer && (
              <span
                className={cn(
                  "label-sm shrink-0 rounded-full px-2 py-0.5",
                  CUSTOMER_STATUS_STYLES[customer.status]
                )}
              >
                {CUSTOMER_STATUS_LABELS[customer.status]}
              </span>
            )}
          </div>
          {contactLine && <p className="body-sm text-on-surface-variant">{contactLine}</p>}
        </div>

        {customer && (
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={cn(
                "label-sm rounded-full px-2 py-0.5",
                DIET_PREFERENCE_STYLES[customer.dietPreference]
              )}
            >
              {DIET_PREFERENCE_LABELS[customer.dietPreference]}
            </span>
            {customer.advanceAmount != null && customer.advanceAmount > 0 && (
              <span className="label-sm text-on-surface-variant">
                Advance: {formatCurrency(customer.advanceAmount)}
              </span>
            )}
          </div>
        )}

        {customer?.note && (
          <p className="body-sm whitespace-pre-line text-on-surface-variant">{customer.note}</p>
        )}

        <div className="flex items-center justify-between gap-3 border-t border-border pt-3">
          <div>
            <p className="label-sm text-on-surface-variant">Date</p>
            <p className="body-sm text-on-surface">{formatDate(delivery.date)}</p>
          </div>
          {delivery.deliveredAt && (
            <div className="text-right">
              <p className="label-sm text-on-surface-variant">Delivered At</p>
              <p className="body-sm text-on-surface">{formatTime(delivery.deliveredAt)}</p>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
