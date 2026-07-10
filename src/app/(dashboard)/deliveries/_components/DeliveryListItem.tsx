import Link from "next/link";

import { Button } from "@/components/ui/button";
import { ROUTES } from "@/lib/routes";
import { cn } from "@/lib/utils";
import type { Delivery, DeliveryStatus } from "@/types/delivery";

const STATUS_STYLES: Record<DeliveryStatus, string> = {
  Scheduled: "bg-muted text-on-surface-variant",
  "Out for Delivery": "bg-primary-container/15 text-primary",
  Delivered: "bg-secondary-container text-on-secondary-container",
  Cancelled: "bg-error-container text-on-error-container",
};

type DeliveryListItemProps = {
  delivery: Delivery;
};

export function DeliveryListItem({ delivery }: DeliveryListItemProps) {
  const isActionable =
    delivery.status === "Scheduled" || delivery.status === "Out for Delivery";

  return (
    <div className="flex flex-col gap-3 p-4">
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <Link
            href={ROUTES.CUSTOMER_EDIT(delivery.customerId)}
            className="body-md text-on-surface hover:text-primary hover:underline"
          >
            {delivery.customerName}
          </Link>
          <p className="body-sm truncate text-on-surface-variant">
            {delivery.address}
          </p>
        </div>
        <span
          className={cn(
            "label-sm shrink-0 rounded-full px-2.5 py-1",
            STATUS_STYLES[delivery.status]
          )}
        >
          {delivery.status}
        </span>
      </div>

      <p className="body-sm text-on-surface-variant">
        {delivery.mealType} • {delivery.plan} • {delivery.time}
      </p>

      {isActionable && (
        <div className="flex gap-2">
          <Button size="sm" variant="secondary" className="flex-1">
            Mark as Delivered
          </Button>
          <Button size="sm" variant="destructive" className="flex-1">
            Cancel
          </Button>
        </div>
      )}
    </div>
  );
}
