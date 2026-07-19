import type { CustomerStatus, DietPreference } from "@/types/customer";

export const CUSTOMER_STATUS_STYLES: Record<CustomerStatus, string> = {
  ACTIVE: "bg-primary-container/15 text-primary",
  PAUSED: "bg-muted text-on-surface-variant",
};

export const CUSTOMER_STATUS_LABELS: Record<CustomerStatus, string> = {
  ACTIVE: "Active",
  PAUSED: "Paused",
};

// Veg is styled with the success (green) token, matching the near-universal
// green-dot convention on Indian food packaging; non-veg uses the tertiary
// (warm amber) token rather than error/red, since red is reserved for
// negative states elsewhere in the app.
export const DIET_PREFERENCE_STYLES: Record<DietPreference, string> = {
  VEG: "bg-success-container text-on-success-container",
  NON_VEG: "bg-tertiary-container text-on-tertiary-container",
  EITHER: "bg-muted text-on-surface-variant",
};

export const DIET_PREFERENCE_LABELS: Record<DietPreference, string> = {
  VEG: "Veg",
  NON_VEG: "Non-Veg",
  EITHER: "Veg & Non-Veg",
};

// "Overdue" isn't a stored customer status — it's derived from whether the
// customer has an unpaid invoice past its period end.
export const CUSTOMER_OVERDUE_STYLE = "bg-error-container text-on-error-container";

export function getInitials(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}
