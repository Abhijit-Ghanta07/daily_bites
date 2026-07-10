import type { MealType } from "@/types/delivery";
import { MealTypeOverviewCard } from "./MealTypeOverviewCard";

const MEAL_TYPES: MealType[] = ["Breakfast", "Lunch", "Dinner"];

export function MealTypeOverviewList() {
  return (
    <div className="flex flex-col gap-3">
      {MEAL_TYPES.map((type) => (
        <MealTypeOverviewCard key={type} type={type} />
      ))}
    </div>
  );
}
