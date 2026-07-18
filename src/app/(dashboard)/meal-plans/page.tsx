import { MealPlanHeader } from "./_components/MealPlanHeader";
import { MealPlanOverviewList } from "./_components/MealPlanOverviewList";

export default function MealPlansPage() {
  return (
    <div className="flex flex-col gap-5 p-4">
      <MealPlanHeader />
      <MealPlanOverviewList />
    </div>
  );
}
