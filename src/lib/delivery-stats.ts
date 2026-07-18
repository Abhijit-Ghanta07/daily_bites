import type { MealSummaryItem } from "@/types/dashboard";
import type {
  Delivery,
  DeliveryStatus,
  DeliveryStatusFilter,
  MealTypeFilter,
} from "@/types/delivery";

// A delivery still on its way through the kitchen/dispatch pipeline —
// shared by the dashboard's "Meals Today"/"Upcoming Deliveries" cards and
// the deliveries page stats strip, so all three agree on what "pending" means.
export const IN_PROGRESS_DELIVERY_STATUSES: DeliveryStatus[] = [
  "SCHEDULED",
  "PREPARING",
  "OUT_FOR_DELIVERY",
];

export function filterDeliveriesByMealType(
  deliveries: Delivery[],
  mealType: MealTypeFilter
): Delivery[] {
  return mealType === "ALL"
    ? deliveries
    : deliveries.filter((delivery) => delivery.mealType === mealType);
}

export function filterDeliveriesByStatus(
  deliveries: Delivery[],
  status: DeliveryStatusFilter
): Delivery[] {
  return status === "ALL"
    ? deliveries
    : deliveries.filter((delivery) => delivery.status === status);
}

export function computeMealSummary(deliveries: Delivery[]): MealSummaryItem[] {
  const delivered = deliveries.filter((delivery) => delivery.status === "DELIVERED").length;
  const pending = deliveries.filter((delivery) =>
    IN_PROGRESS_DELIVERY_STATUSES.includes(delivery.status)
  ).length;
  const cancelled = deliveries.filter(
    (delivery) => delivery.status === "CANCELLED" || delivery.status === "REJECTED"
  ).length;

  return [
    { label: "Total Meals", value: deliveries.length },
    { label: "Delivered", value: delivered },
    { label: "Pending", value: pending },
    { label: "Cancelled", value: cancelled },
  ];
}
