import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { ROUTES } from "@/lib/routes";
import { cn } from "@/lib/utils";
import { formatDeliveryStatus, formatMealType } from "@/types/delivery";
import type { Delivery, DeliveryStatus } from "@/types/delivery";

const STATUS_STYLES: Record<DeliveryStatus, string> = {
  SCHEDULED: "bg-muted text-on-surface-variant",
  PREPARING: "bg-primary-container/15 text-primary",
  OUT_FOR_DELIVERY: "bg-primary-container/15 text-primary",
  DELIVERED: "bg-success-container text-on-success-container",
  CANCELLED: "bg-error-container text-on-error-container",
  REJECTED: "bg-error-container text-on-error-container",
};

type DeliveryDetailsHeaderProps = {
  delivery: Delivery;
};

export function DeliveryDetailsHeader({ delivery }: DeliveryDetailsHeaderProps) {
  return (
    <div className="flex items-center gap-3">
      <Link
        href={ROUTES.VENDOR.DELIVERIES}
        aria-label="Back to deliveries"
        className={cn(buttonVariants({ variant: "ghost", size: "icon" }))}
      >
        <ArrowLeft className="size-4" />
      </Link>

      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <h1 className="headline-lg-mobile truncate text-on-surface">
            {delivery.customerName}
          </h1>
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
      </div>
    </div>
  );
}
