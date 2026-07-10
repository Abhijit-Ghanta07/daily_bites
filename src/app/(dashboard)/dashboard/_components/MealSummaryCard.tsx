import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { MEAL_SUMMARY } from "@/lib/mock-data/dashboard";

export function MealSummaryCard() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Meals Today</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-4 gap-2 text-center">
          {MEAL_SUMMARY.map((item) => (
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
      </CardContent>
    </Card>
  );
}
