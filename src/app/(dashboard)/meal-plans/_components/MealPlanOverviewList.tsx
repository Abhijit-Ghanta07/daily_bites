import { MEAL_PLANS } from "@/lib/mock-data/meal-plans";
import { MealPlanOverviewCard } from "./MealPlanOverviewCard";

export function MealPlanOverviewList() {
  return (
    <div className="flex flex-col gap-3">
      {MEAL_PLANS.map((plan) => (
        <MealPlanOverviewCard key={plan.id} plan={plan} />
      ))}
    </div>
  );
}
