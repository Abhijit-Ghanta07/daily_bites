import Link from "next/link";

import {
  Card,
  CardAction,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { UPCOMING_DELIVERIES } from "@/lib/mock-data/dashboard";
import { ROUTES } from "@/lib/routes";
import { cn } from "@/lib/utils";

export function UpcomingDeliveriesCard() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Upcoming Deliveries</CardTitle>
        <CardAction>
          <Link href={ROUTES.DELIVERIES} className="label-md text-primary">
            View all
          </Link>
        </CardAction>
      </CardHeader>
      <CardContent className="flex flex-col gap-3">
        {UPCOMING_DELIVERIES.map((delivery, index) => (
          <div
            key={delivery.customer}
            className={cn(
              "flex items-center justify-between pb-3",
              index < UPCOMING_DELIVERIES.length - 1 &&
                "border-b border-border"
            )}
          >
            <div>
              <p className="body-md text-on-surface">{delivery.customer}</p>
              <p className="body-sm text-on-surface-variant">
                {delivery.plan} • {delivery.time}
              </p>
            </div>
            <span
              className={cn(
                "label-sm rounded-full px-2.5 py-1",
                delivery.status === "Out for delivery"
                  ? "bg-primary-container/15 text-primary"
                  : "bg-muted text-on-surface-variant"
              )}
            >
              {delivery.status}
            </span>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
