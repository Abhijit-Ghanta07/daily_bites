import { MealPlanHeader } from "./_components/MealPlanHeader";
import { MealTypeOverviewList } from "./_components/MealTypeOverviewList";

export default function MealPlansPage() {
  return (
    <div className="flex flex-col gap-5 p-4">
      <MealPlanHeader />
      <MealTypeOverviewList />
    </div>
  );
}
