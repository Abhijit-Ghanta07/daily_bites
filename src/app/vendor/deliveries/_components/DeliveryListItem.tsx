"use client";

import Link from "next/link";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { ROUTES } from "@/lib/routes";
import { cn } from "@/lib/utils";
import {
  ALLOWED_DELIVERY_TRANSITIONS,
  formatDeliveryStatus,
  formatMealType,
} from "@/types/delivery";
import type { Delivery, DeliveryStatus } from "@/types/delivery";

const STATUS_STYLES: Record<DeliveryStatus, string> = {
  SCHEDULED: "bg-muted text-on-surface-variant",
  PREPARING: "bg-primary-container/15 text-primary",
  OUT_FOR_DELIVERY: "bg-primary-container/15 text-primary",
  DELIVERED: "bg-success-container text-on-success-container",
  CANCELLED: "bg-error-container text-on-error-container",
  REJECTED: "bg-error-container text-on-error-container",
};

// A light background wash per status so the card itself is scannable at a
// glance, without having to read the badge text row by row.
const CARD_TINTS: Record<DeliveryStatus, string> = {
  SCHEDULED: "bg-card",
  PREPARING: "bg-primary-container/5",
  OUT_FOR_DELIVERY: "bg-primary-container/8",
  DELIVERED: "bg-success-container/10",
  CANCELLED: "bg-error-container/10",
  REJECTED: "bg-error-container/10",
};

const NEGATIVE_STATUSES: DeliveryStatus[] = ["CANCELLED", "REJECTED"];

type DeliveryListItemProps = {
  delivery: Delivery;
  onUpdateStatus: (deliveryId: number, status: DeliveryStatus) => Promise<string | null>;
  selected?: boolean;
  onToggleSelect?: (deliveryId: number) => void;
};

export function DeliveryListItem({
  delivery,
  onUpdateStatus,
  selected = false,
  onToggleSelect,
}: DeliveryListItemProps) {
  const [pendingStatus, setPendingStatus] = useState<DeliveryStatus | null>(null);
  const [error, setError] = useState<string | null>(null);

  const nextStatuses = ALLOWED_DELIVERY_TRANSITIONS[delivery.status] ?? [];
  const primaryStatus = nextStatuses.find((status) => !NEGATIVE_STATUSES.includes(status));
  const negativeStatuses = nextStatuses.filter((status) => NEGATIVE_STATUSES.includes(status));

  const contactLine = [delivery.customerPhone, delivery.customerEmail, delivery.address]
    .filter((field): field is string => Boolean(field))
    .join(" · ");

  async function handleUpdate(status: DeliveryStatus) {
    setPendingStatus(status);
    setError(null);
    const message = await onUpdateStatus(delivery.id, status);
    setPendingStatus(null);
    if (message) setError(message);
  }

  return (
    <div
      className={cn(
        "flex items-start gap-3 rounded-lg border border-border p-3",
        CARD_TINTS[delivery.status]
      )}
    >
      {onToggleSelect && (
        <Checkbox
          checked={selected}
          onCheckedChange={() => onToggleSelect(delivery.id)}
          aria-label={`Select ${delivery.customerName}`}
          className="mt-1"
        />
      )}

      <div className="flex min-w-0 flex-1 flex-col gap-1.5">
        <div className="flex items-start justify-between gap-2">
          <Link
            href={ROUTES.VENDOR.CUSTOMER_DETAILS(String(delivery.customerId))}
            className="body-md text-on-surface hover:text-primary hover:underline"
          >
            {delivery.customerName}
          </Link>
          <span
            className={cn(
              "label-sm shrink-0 rounded-full px-2.5 py-1",
              STATUS_STYLES[delivery.status]
            )}
          >
            {formatDeliveryStatus(delivery.status)}
          </span>
        </div>

        <p className="body-sm text-on-surface-variant">{formatMealType(delivery.mealType)}</p>

        {contactLine && (
          <p className="body-sm truncate text-on-surface-variant">{contactLine}</p>
        )}

        {delivery.notes && (
          <p className="body-sm text-on-surface-variant italic">Note: {delivery.notes}</p>
        )}

        {nextStatuses.length > 0 && (
          <div className="flex flex-wrap items-center justify-end gap-2 pt-1">
            {primaryStatus && (
              <Button
                size="sm"
                disabled={pendingStatus !== null}
                loading={pendingStatus === primaryStatus}
                onClick={() => handleUpdate(primaryStatus)}
              >
                Mark {formatDeliveryStatus(primaryStatus)}
              </Button>
            )}
            {negativeStatuses.map((status) => (
              <Button
                key={status}
                size="sm"
                variant="destructive"
                disabled={pendingStatus !== null}
                loading={pendingStatus === status}
                onClick={() => handleUpdate(status)}
              >
                {formatDeliveryStatus(status)}
              </Button>
            ))}
          </div>
        )}

        {error && <p className="body-sm text-destructive">{error}</p>}
      </div>
    </div>
  );
}
