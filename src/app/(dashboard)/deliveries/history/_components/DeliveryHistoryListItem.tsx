import { cn } from "@/lib/utils";
import type { Delivery, DeliveryStatus } from "@/types/delivery";

const STATUS_STYLES: Record<DeliveryStatus, string> = {
  Scheduled: "bg-muted text-on-surface-variant",
  "Out for Delivery": "bg-primary-container/15 text-primary",
  Delivered: "bg-secondary-container text-on-secondary-container",
  Cancelled: "bg-error-container text-on-error-container",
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
          {delivery.mealType} • {delivery.plan}
        </p>
        <p className="label-sm mt-1 text-on-surface-variant">
          {formatDate(delivery.date)} • {delivery.time}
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
  );
}
