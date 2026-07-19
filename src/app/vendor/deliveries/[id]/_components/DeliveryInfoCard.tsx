import Link from "next/link";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ROUTES } from "@/lib/routes";
import type { Delivery } from "@/types/delivery";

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
};

export function DeliveryInfoCard({ delivery }: DeliveryInfoCardProps) {
  const contactLine = [delivery.customerPhone, delivery.customerEmail, delivery.address]
    .filter((field): field is string => Boolean(field))
    .join(" · ");

  return (
    <Card>
      <CardHeader>
        <CardTitle>Customer & Delivery Info</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-3">
        <div>
          <Link
            href={ROUTES.VENDOR.CUSTOMER_DETAILS(String(delivery.customerId))}
            className="body-md text-on-surface hover:text-primary hover:underline"
          >
            {delivery.customerName}
          </Link>
          {contactLine && <p className="body-sm text-on-surface-variant">{contactLine}</p>}
        </div>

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
