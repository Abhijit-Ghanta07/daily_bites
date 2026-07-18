import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { formatMealType, type MealType } from "@/types/delivery";

type MealPlanPopularityCardProps = {
  counts: { type: MealType; count: number }[];
};

export function MealPlanPopularityCard({
  counts,
}: MealPlanPopularityCardProps) {
  const max = Math.max(...counts.map((item) => item.count), 1);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Plan Popularity</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-3">
        {counts.map((item) => (
          <div key={item.type} className="flex items-center gap-3">
            <span className="body-sm w-20 shrink-0 text-on-surface-variant">
              {formatMealType(item.type)}
            </span>
            <div className="h-6 flex-1 rounded-full bg-muted">
              <div
                className="h-6 rounded-full bg-primary"
                style={{ width: `${(item.count / max) * 100}%` }}
              />
            </div>
            <span className="label-sm w-6 shrink-0 text-right text-on-surface">
              {item.count}
            </span>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
