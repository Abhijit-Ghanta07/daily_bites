"use client";

import Link from "next/link";
import { useState } from "react";
import { ChevronRight, Utensils } from "lucide-react";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { ROUTES } from "@/lib/routes";
import { cn } from "@/lib/utils";
import {
  ALLOWED_DELIVERY_TRANSITIONS,
  MEAL_TYPE_BADGE_STYLES,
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
  onUpdateStatus: (
    deliveryId: number,
    status: DeliveryStatus,
    rejectionNote?: string
  ) => Promise<string | null>;
  selected?: boolean;
  onToggleSelect?: (deliveryId: number) => void;
  guestMealCount?: number;
};

export function DeliveryListItem({
  delivery,
  onUpdateStatus,
  selected = false,
  onToggleSelect,
  guestMealCount = 0,
}: DeliveryListItemProps) {
  const [pendingStatus, setPendingStatus] = useState<DeliveryStatus | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [rejectDialogStatus, setRejectDialogStatus] = useState<DeliveryStatus | null>(null);
  const [rejectionNote, setRejectionNote] = useState("");

  const nextStatuses = ALLOWED_DELIVERY_TRANSITIONS[delivery.status] ?? [];
  const primaryStatus = nextStatuses.find((status) => !NEGATIVE_STATUSES.includes(status));
  const negativeStatuses = nextStatuses.filter((status) => NEGATIVE_STATUSES.includes(status));

  const phoneEmailLine = [delivery.customerPhone, delivery.customerEmail]
    .filter((field): field is string => Boolean(field))
    .join(" · ");

  async function handleUpdate(status: DeliveryStatus, note?: string) {
    setPendingStatus(status);
    setError(null);
    const message = await onUpdateStatus(delivery.id, status, note);
    setPendingStatus(null);
    if (message) setError(message);
  }

  function openRejectDialog(status: DeliveryStatus) {
    setRejectionNote("");
    setRejectDialogStatus(status);
  }

  async function confirmReject() {
    if (!rejectDialogStatus) return;
    const status = rejectDialogStatus;
    setRejectDialogStatus(null);
    await handleUpdate(status, rejectionNote.trim() || undefined);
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
          <div className="flex min-w-0 flex-wrap items-center gap-2">
            <Link
              href={ROUTES.VENDOR.CUSTOMER_DETAILS(String(delivery.customerId))}
              className="body-md text-on-surface hover:text-primary hover:underline"
            >
              {delivery.customerName}
            </Link>
            <span
              className={cn(
                "label-sm shrink-0 rounded-full px-2 py-0.5",
                MEAL_TYPE_BADGE_STYLES[delivery.mealType]
              )}
            >
              {formatMealType(delivery.mealType)}
            </span>
          </div>
          <span
            className={cn(
              "label-sm shrink-0 rounded-full px-2.5 py-1",
              STATUS_STYLES[delivery.status]
            )}
          >
            {formatDeliveryStatus(delivery.status)}
          </span>
        </div>

        {phoneEmailLine && (
          <p className="body-sm truncate text-on-surface-variant">{phoneEmailLine}</p>
        )}

        {delivery.address && (
          <p className="body-sm truncate text-on-surface-variant">{delivery.address}</p>
        )}

        {guestMealCount > 0 && (
          <span className="label-sm flex w-fit items-center gap-1 rounded-full bg-tertiary-container px-2 py-0.5 text-on-tertiary-container">
            <Utensils className="size-3" />
            {guestMealCount} guest meal{guestMealCount > 1 ? "s" : ""}
          </span>
        )}

        {delivery.notes && (
          <p className="body-sm text-on-surface-variant italic">Note: {delivery.notes}</p>
        )}

        {delivery.rejectionNote && (
          <p className="body-sm text-destructive italic">Reason: {delivery.rejectionNote}</p>
        )}

        <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
          <Link
            href={ROUTES.VENDOR.DELIVERY_DETAILS(String(delivery.id))}
            className="label-sm flex items-center gap-0.5 text-primary hover:underline"
          >
            View details
            <ChevronRight className="size-3.5" />
          </Link>

          {nextStatuses.length > 0 && (
            <div className="flex flex-wrap items-center justify-end gap-2">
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
                  onClick={() => openRejectDialog(status)}
                >
                  {formatDeliveryStatus(status)}
                </Button>
              ))}
            </div>
          )}
        </div>

        {error && <p className="body-sm text-destructive">{error}</p>}
      </div>

      <AlertDialog
        open={rejectDialogStatus !== null}
        onOpenChange={(open) => !open && setRejectDialogStatus(null)}
      >
        <AlertDialogContent>
          <AlertDialogTitle>
            {rejectDialogStatus ? `Mark ${formatDeliveryStatus(rejectDialogStatus)}` : ""}
          </AlertDialogTitle>
          <AlertDialogDescription>
            Add an optional reason — this is shown separately from the delivery&apos;s general note.
          </AlertDialogDescription>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="reject-note">Reason</Label>
            <Textarea
              id="reject-note"
              placeholder="e.g. customer unavailable, order refused…"
              value={rejectionNote}
              onChange={(event) => setRejectionNote(event.target.value)}
            />
          </div>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={confirmReject}>Confirm</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
