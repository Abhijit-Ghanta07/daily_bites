import { notFound } from "next/navigation";

import { MEAL_PLANS } from "@/lib/mock-data/meal-plans";
import { EditMealPlanForm } from "./_components/EditMealPlanForm";

type EditMealPlanPageProps = {
  params: Promise<{ id: string }>;
};

export default async function EditMealPlanPage({
  params,
}: EditMealPlanPageProps) {
  const { id } = await params;
  const plan = MEAL_PLANS.find((item) => item.id === id);

  if (!plan) {
    notFound();
  }

  return (
    <div className="flex flex-col gap-5 p-4">
      <div>
        <h1 className="headline-lg-mobile text-on-surface">Edit Meal Plan</h1>
        <p className="body-md text-on-surface-variant">
          Update the delivery time, note, and menu
        </p>
      </div>

      <EditMealPlanForm plan={plan} />
    </div>
  );
}
