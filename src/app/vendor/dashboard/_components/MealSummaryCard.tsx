import { useMemo } from "react";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { computeMealSummary } from "@/lib/delivery-stats";
import type { Delivery } from "@/types/delivery";

type MealSummaryCardProps = {
  deliveries: Delivery[];
  loading?: boolean;
};

export function MealSummaryCard({ deliveries, loading }: MealSummaryCardProps) {
  const items = useMemo(() => computeMealSummary(deliveries), [deliveries]);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Meals Today</CardTitle>
      </CardHeader>
      <CardContent>
        {loading ? (
          <div className="grid grid-cols-4 gap-2">
            {Array.from({ length: 4 }).map((_, index) => (
              <div key={index} className="flex flex-col items-center gap-1.5">
                <Skeleton className="h-6 w-8" />
                <Skeleton className="h-3 w-12" />
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-4 gap-2 text-center">
            {items.map((item) => (
              <div key={item.label} className="flex flex-col gap-1">
                <span className="headline-sm text-on-surface">
                  {item.value}
                </span>
                <span className="label-sm text-on-surface-variant">
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
