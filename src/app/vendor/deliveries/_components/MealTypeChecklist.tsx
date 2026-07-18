"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { cn } from "@/lib/utils";
import {
  ALLOWED_DELIVERY_TRANSITIONS,
  formatDeliveryStatus,
  formatMealType,
} from "@/types/delivery";
import type { Delivery, DeliveryStatus, MealType } from "@/types/delivery";

const STATUS_STYLES: Record<DeliveryStatus, string> = {
  SCHEDULED: "bg-muted text-on-surface-variant",
  PREPARING: "bg-primary-container/15 text-primary",
  OUT_FOR_DELIVERY: "bg-primary-container/15 text-primary",
  DELIVERED: "bg-secondary-container text-on-secondary-container",
  CANCELLED: "bg-error-container text-on-error-container",
  REJECTED: "bg-error-container text-on-error-container",
};

// Statuses that end a delivery negatively get the destructive button style,
// regardless of where they sit in the allowed-transition list.
const NEGATIVE_STATUSES: DeliveryStatus[] = ["CANCELLED", "REJECTED"];

function buttonVariantFor(nextStatus: DeliveryStatus) {
  if (NEGATIVE_STATUSES.includes(nextStatus)) return "destructive" as const;
  if (nextStatus === "DELIVERED") return "secondary" as const;
  return "outline" as const;
}

type MealTypeChecklistProps = {
  mealType: MealType;
  rows: Delivery[];
  onUpdateStatus: (
    deliveryId: number,
    status: DeliveryStatus
  ) => Promise<string | null>;
};

export function MealTypeChecklist({
  mealType,
  rows,
  onUpdateStatus,
}: MealTypeChecklistProps) {
  const [pendingId, setPendingId] = useState<number | null>(null);
  const [rowErrors, setRowErrors] = useState<Record<number, string>>({});

  async function handleUpdate(deliveryId: number, status: DeliveryStatus) {
    setPendingId(deliveryId);
    setRowErrors((prev) => ({ ...prev, [deliveryId]: "" }));

    const errorMessage = await onUpdateStatus(deliveryId, status);

    setPendingId(null);
    if (errorMessage) {
      setRowErrors((prev) => ({ ...prev, [deliveryId]: errorMessage }));
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>{formatMealType(mealType)}</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-3">
        {rows.length === 0 ? (
          <p className="body-sm text-on-surface-variant">
            No customers subscribed to {formatMealType(mealType).toLowerCase()} today.
          </p>
        ) : (
          rows.map((row) => {
            const nextStatuses = ALLOWED_DELIVERY_TRANSITIONS[row.status] ?? [];

            return (
              <div
                key={row.id}
                className="flex flex-col gap-2 rounded-lg border border-border p-3"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="body-md text-on-surface">
                    {row.customerName}
                  </span>
                  <span
                    className={cn(
                      "label-sm rounded-full px-2.5 py-1",
                      STATUS_STYLES[row.status]
                    )}
                  >
                    {formatDeliveryStatus(row.status)}
                  </span>
                </div>

                {nextStatuses.length > 0 && (
                  <div className="flex gap-2">
                    {nextStatuses.map((nextStatus) => (
                      <Button
                        key={nextStatus}
                        size="sm"
                        variant={buttonVariantFor(nextStatus)}
                        className="flex-1"
                        disabled={pendingId === row.id}
                        onClick={() => handleUpdate(row.id, nextStatus)}
                      >
                        {formatDeliveryStatus(nextStatus)}
                      </Button>
                    ))}
                  </div>
                )}

                {rowErrors[row.id] && (
                  <p className="body-sm text-destructive">{rowErrors[row.id]}</p>
                )}
              </div>
            );
          })
        )}
      </CardContent>
    </Card>
  );
}
