import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { cn } from "@/lib/utils";
import type { DeliveryStatus, MealType } from "@/types/delivery";
import type { ChecklistRow } from "../_hooks/useDailyDeliveryChecklist";

const STATUS_STYLES: Record<DeliveryStatus, string> = {
  Scheduled: "bg-muted text-on-surface-variant",
  "Out for Delivery": "bg-primary-container/15 text-primary",
  Delivered: "bg-secondary-container text-on-secondary-container",
  Cancelled: "bg-error-container text-on-error-container",
};

type MealTypeChecklistProps = {
  mealType: MealType;
  rows: ChecklistRow[];
  onUpdateStatus: (deliveryId: string, status: DeliveryStatus) => void;
};

export function MealTypeChecklist({
  mealType,
  rows,
  onUpdateStatus,
}: MealTypeChecklistProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>{mealType}</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-3">
        {rows.length === 0 ? (
          <p className="body-sm text-on-surface-variant">
            No customers subscribed to {mealType.toLowerCase()} today.
          </p>
        ) : (
          rows.map((row) => {
            const isPending =
              row.status === "Scheduled" || row.status === "Out for Delivery";

            return (
              <div
                key={row.deliveryId}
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
                    {row.status}
                  </span>
                </div>

                {isPending && (
                  <div className="flex gap-2">
                    {row.status === "Scheduled" && (
                      <Button
                        size="sm"
                        variant="outline"
                        className="flex-1"
                        onClick={() =>
                          onUpdateStatus(row.deliveryId, "Out for Delivery")
                        }
                      >
                        Approve
                      </Button>
                    )}
                    <Button
                      size="sm"
                      variant="secondary"
                      className="flex-1"
                      onClick={() =>
                        onUpdateStatus(row.deliveryId, "Delivered")
                      }
                    >
                      Mark Delivered
                    </Button>
                    <Button
                      size="sm"
                      variant="destructive"
                      className="flex-1"
                      onClick={() =>
                        onUpdateStatus(row.deliveryId, "Cancelled")
                      }
                    >
                      Cancel
                    </Button>
                  </div>
                )}
              </div>
            );
          })
        )}
      </CardContent>
    </Card>
  );
}
