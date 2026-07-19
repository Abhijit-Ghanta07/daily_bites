"use client";

import Link from "next/link";

import {
  Card,
  CardAction,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { useRole } from "@/hooks/useRole";
import { getCommonRoutesForRole } from "@/lib/auth/roles";
import { ROUTES } from "@/lib/routes";
import { cn } from "@/lib/utils";
import type { UpcomingDelivery } from "@/types/dashboard";
import { formatDeliveryStatus, formatMealType } from "@/types/delivery";

type UpcomingDeliveriesCardProps = {
  deliveries: UpcomingDelivery[];
  loading?: boolean;
};

export function UpcomingDeliveriesCard({
  deliveries,
  loading,
}: UpcomingDeliveriesCardProps) {
  const routes = getCommonRoutesForRole(useRole());

  return (
    <Card>
      <CardHeader>
        <CardTitle>Upcoming Deliveries</CardTitle>
        <CardAction>
          <Link href={routes.DELIVERIES} className="label-md text-primary">
            View all
          </Link>
        </CardAction>
      </CardHeader>
      <CardContent className="flex flex-col gap-3">
        {loading ? (
          <div className="flex flex-col gap-3">
            {Array.from({ length: 3 }).map((_, index) => (
              <div key={index} className="flex items-center justify-between pb-3">
                <div className="flex flex-col gap-1.5">
                  <Skeleton className="h-4 w-28" />
                  <Skeleton className="h-3 w-16" />
                </div>
                <Skeleton className="h-5 w-20 rounded-full" />
              </div>
            ))}
          </div>
        ) : deliveries.length === 0 ? (
          <p className="body-sm text-on-surface-variant">
            No deliveries in progress right now.
          </p>
        ) : (
          deliveries.map((delivery, index) => (
            <div
              key={`${delivery.customer}-${delivery.mealType}-${index}`}
              className={cn(
                "flex items-center justify-between pb-3",
                index < deliveries.length - 1 && "border-b border-border"
              )}
            >
              <div className="min-w-0">
                <Link
                  href={ROUTES.VENDOR.CUSTOMER_DETAILS(String(delivery.customerId))}
                  className="body-md text-on-surface hover:text-primary hover:underline"
                >
                  {delivery.customer}
                </Link>
                <p className="body-sm text-on-surface-variant">
                  {formatMealType(delivery.mealType)}
                </p>
              </div>
              <span
                className={cn(
                  "label-sm rounded-full px-2.5 py-1",
                  delivery.status === "OUT_FOR_DELIVERY"
                    ? "bg-primary-container/15 text-primary"
                    : "bg-muted text-on-surface-variant"
                )}
              >
                {formatDeliveryStatus(delivery.status)}
              </span>
            </div>
          ))
        )}
      </CardContent>
    </Card>
  );
}
