export type MealType = "BREAKFAST" | "LUNCH" | "DINNER";

export type DeliveryStatus =
  | "SCHEDULED"
  | "PREPARING"
  | "OUT_FOR_DELIVERY"
  | "DELIVERED"
  | "CANCELLED"
  | "REJECTED";

export type Delivery = {
  id: number;
  customerId: number;
  customerName: string;
  address: string | null;
  mealType: MealType;
  date: string;
  status: DeliveryStatus;
  deliveredAt: string | null;
  notes: string | null;
};

const MEAL_TYPE_LABELS: Record<MealType, string> = {
  BREAKFAST: "Breakfast",
  LUNCH: "Lunch",
  DINNER: "Dinner",
};

export function formatMealType(mealType: MealType): string {
  return MEAL_TYPE_LABELS[mealType];
}

const DELIVERY_STATUS_LABELS: Record<DeliveryStatus, string> = {
  SCHEDULED: "Scheduled",
  PREPARING: "Preparing",
  OUT_FOR_DELIVERY: "Out for Delivery",
  DELIVERED: "Delivered",
  CANCELLED: "Cancelled",
  REJECTED: "Rejected",
};

export function formatDeliveryStatus(status: DeliveryStatus): string {
  return DELIVERY_STATUS_LABELS[status];
}

// Mirrors the backend's ALLOWED_TRANSITIONS in deliveryLog.service.ts — the UI
// should only ever offer a next-status button the server will actually accept.
export const ALLOWED_DELIVERY_TRANSITIONS: Partial<Record<DeliveryStatus, DeliveryStatus[]>> = {
  SCHEDULED: ["PREPARING", "CANCELLED"],
  PREPARING: ["OUT_FOR_DELIVERY", "CANCELLED"],
  OUT_FOR_DELIVERY: ["DELIVERED", "REJECTED", "CANCELLED"],
};
