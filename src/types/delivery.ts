export type MealType = "BREAKFAST" | "LUNCH" | "DINNER";

export const ALL_MEAL_TYPES: MealType[] = ["BREAKFAST", "LUNCH", "DINNER"];

// Used by meal-type filter dropdowns: a specific meal type, or the
// unfiltered "show everything" state.
export type MealTypeFilter = MealType | "ALL";

export type DeliveryStatus =
  | "SCHEDULED"
  | "PREPARING"
  | "OUT_FOR_DELIVERY"
  | "DELIVERED"
  | "CANCELLED"
  | "REJECTED";

export const ALL_DELIVERY_STATUSES: DeliveryStatus[] = [
  "SCHEDULED",
  "PREPARING",
  "OUT_FOR_DELIVERY",
  "DELIVERED",
  "CANCELLED",
  "REJECTED",
];

// Used by the status-filter dropdown: a specific status, or the unfiltered
// "show everything" state.
export type DeliveryStatusFilter = DeliveryStatus | "ALL";

export type Delivery = {
  id: number;
  customerId: number;
  customerName: string;
  customerPhone: string | null;
  customerEmail: string | null;
  address: string | null;
  mealType: MealType;
  date: string;
  status: DeliveryStatus;
  deliveredAt: string | null;
  notes: string | null;
  rejectionNote: string | null;
};

const MEAL_TYPE_LABELS: Record<MealType, string> = {
  BREAKFAST: "Breakfast",
  LUNCH: "Lunch",
  DINNER: "Dinner",
};

export function formatMealType(mealType: MealType): string {
  return MEAL_TYPE_LABELS[mealType];
}

// A distinct accent per meal type so meal-type badges read at a glance
// instead of blending into every other neutral chip on the page — warm
// amber for the morning meal, blue for the midday one, purple for the
// evening one. Custom (non-core) plans fall back to plain muted elsewhere,
// since "custom" isn't really a time-of-day category.
export const MEAL_TYPE_BADGE_STYLES: Record<MealType, string> = {
  BREAKFAST: "bg-tertiary-container text-on-tertiary-container",
  LUNCH: "bg-primary-container/15 text-primary",
  DINNER: "bg-secondary-container text-on-secondary-container",
};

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
