import { useMemo } from "react";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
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
          <p className="body-sm text-on-surface-variant">Loading meals…</p>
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
