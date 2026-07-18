import { notFound } from "next/navigation";

import { getMealContribution } from "@/lib/customer-pricing";
import { asMealType } from "@/lib/meal-plan-utils";
import { CUSTOMERS } from "@/lib/mock-data/customers";
import { MEAL_PLANS } from "@/lib/mock-data/meal-plans";
import { MealPlanDetailsHeader } from "./_components/MealPlanDetailsHeader";
import { MealPlanMenuCard } from "./_components/MealPlanMenuCard";
import { MealTypeSubscriberList } from "./_components/MealTypeSubscriberList";
import { MealTypeSummaryCards } from "./_components/MealTypeSummaryCards";

type MealPlanDetailsPageProps = {
  params: Promise<{ id: string }>;
};

export default async function MealPlanDetailsPage({
  params,
}: MealPlanDetailsPageProps) {
  const { id } = await params;
  const plan = MEAL_PLANS.find((item) => item.id === id);

  if (!plan) {
    notFound();
  }

  const mealType = asMealType(plan.name);

  const subscribers = mealType
    ? CUSTOMERS.filter(
        (customer) =>
          customer.mealTypes.find((meal) => meal.type === mealType)
            ?.status === "Active"
      )
    : [];

  const monthlyRevenue = mealType
    ? CUSTOMERS.reduce(
        (sum, customer) => sum + getMealContribution(customer, mealType),
        0
      )
    : 0;

  return (
    <div className="flex flex-col gap-5 p-4">
      <MealPlanDetailsHeader plan={plan} />
      <MealPlanMenuCard plan={plan} />

      {mealType && (
        <>
          <MealTypeSummaryCards
            subscriberCount={subscribers.length}
            monthlyRevenue={monthlyRevenue}
          />
          <MealTypeSubscriberList subscribers={subscribers} mealType={mealType} />
        </>
      )}
    </div>
  );
}
