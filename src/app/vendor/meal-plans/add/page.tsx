import { AddMealPlanForm } from "./_components/AddMealPlanForm";

export default function AddMealPlanPage() {
  return (
    <div className="flex flex-col gap-5 p-4">
      <div>
        <h1 className="headline-lg-mobile text-on-surface">Add Meal Plan</h1>
        <p className="body-md text-on-surface-variant">
          Create a new meal plan with its delivery time and menu
        </p>
      </div>

      <AddMealPlanForm />
    </div>
  );
}
