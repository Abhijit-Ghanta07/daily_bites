import { cn } from "@/lib/utils";
import type { Delivery } from "@/types/delivery";
import { DeliveryListItem } from "./DeliveryListItem";

type DeliveryListProps = {
  deliveries: Delivery[];
};

export function DeliveryList({ deliveries }: DeliveryListProps) {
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
          <DeliveryListItem delivery={delivery} />
        </div>
      ))}
    </div>
  );
}
