import { cn } from "@/lib/utils";
import type { Delivery, DeliveryStatus } from "@/types/delivery";
import { formatDeliveryStatus, formatMealType } from "@/types/delivery";

const STATUS_STYLES: Record<DeliveryStatus, string> = {
  SCHEDULED: "bg-muted text-on-surface-variant",
  PREPARING: "bg-primary-container/15 text-primary",
  OUT_FOR_DELIVERY: "bg-primary-container/15 text-primary",
  DELIVERED: "bg-secondary-container text-on-secondary-container",
  CANCELLED: "bg-error-container text-on-error-container",
  REJECTED: "bg-error-container text-on-error-container",
};

function formatDate(date: string) {
  return new Date(date).toLocaleDateString("en-US", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

type DeliveryHistoryListItemProps = {
  delivery: Delivery;
};

export function DeliveryHistoryListItem({
  delivery,
}: DeliveryHistoryListItemProps) {
  return (
    <div className="flex items-start justify-between gap-3 p-4">
      <div className="min-w-0">
        <p className="body-md text-on-surface">{delivery.customerName}</p>
        <p className="body-sm truncate text-on-surface-variant">
          {formatMealType(delivery.mealType)}
        </p>
        <p className="label-sm mt-1 text-on-surface-variant">
          {formatDate(delivery.date)}
        </p>
      </div>
      <span
        className={cn(
          "label-sm shrink-0 rounded-full px-2.5 py-1",
          STATUS_STYLES[delivery.status]
        )}
      >
        {formatDeliveryStatus(delivery.status)}
      </span>
    </div>
  );
}
