import type { CustomerStatus } from "@/types/customer";

export const CUSTOMER_STATUS_STYLES: Record<CustomerStatus, string> = {
  ACTIVE: "bg-primary-container/15 text-primary",
  PAUSED: "bg-muted text-on-surface-variant",
};

export const CUSTOMER_STATUS_LABELS: Record<CustomerStatus, string> = {
  ACTIVE: "Active",
  PAUSED: "Paused",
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
