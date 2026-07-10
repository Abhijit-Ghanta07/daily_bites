import type { CustomerStatus } from "@/types/customer";

export const CUSTOMER_STATUS_STYLES: Record<CustomerStatus, string> = {
  Active: "bg-primary-container/15 text-primary",
  Paused: "bg-muted text-on-surface-variant",
  Overdue: "bg-error-container text-on-error-container",
};

export function getInitials(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}
