import { cn } from "@/lib/utils";
import type { Delivery } from "@/types/delivery";
import { DeliveryHistoryListItem } from "./DeliveryHistoryListItem";

type DeliveryHistoryListProps = {
  deliveries: Delivery[];
};

export function DeliveryHistoryList({ deliveries }: DeliveryHistoryListProps) {
  if (deliveries.length === 0) {
    return (
      <p className="body-sm rounded-lg border border-border bg-card p-4 text-center text-on-surface-variant">
        No deliveries match your filters.
      </p>
    );
  }

  return (
    <div className="rounded-lg border border-border bg-card">
      {deliveries.map((delivery, index) => (
        <div
          key={delivery.id}
          className={cn(
            index < deliveries.length - 1 && "border-b border-border"
          )}
        >
          <DeliveryHistoryListItem delivery={delivery} />
        </div>
      ))}
    </div>
  );
}
