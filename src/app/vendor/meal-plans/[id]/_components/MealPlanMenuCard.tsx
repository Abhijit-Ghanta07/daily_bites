import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { MealPlan } from "@/types/meal-plan";

type MealPlanMenuCardProps = {
  plan: MealPlan;
};

export function MealPlanMenuCard({ plan }: MealPlanMenuCardProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Menu</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-3">
        {plan.note && (
          <p className="body-sm text-on-surface-variant">{plan.note}</p>
        )}

        {plan.menuItems.length === 0 ? (
          <p className="body-sm text-on-surface-variant">
            No menu items added yet.
          </p>
        ) : (
          <div className="flex flex-wrap gap-2">
            {plan.menuItems.map((item, index) => (
              <span
                key={`${item}-${index}`}
                className="label-sm rounded-full bg-secondary-container px-3 py-1.5 text-on-secondary-container"
              >
                {item}
              </span>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
