import { AddMealPlanForm } from "./_components/AddMealPlanForm";

export default function AddMealPlanPage() {
  return (
    <div className="flex flex-col gap-5 p-4">
      <h1 className="headline-lg-mobile text-on-surface">Add Meal Plan</h1>

      <AddMealPlanForm />
    </div>
  );
}
