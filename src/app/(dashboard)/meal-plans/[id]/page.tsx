import { notFound } from "next/navigation";

import { getMealContribution } from "@/lib/customer-pricing";
import { CUSTOMERS } from "@/lib/mock-data/customers";
import type { MealType } from "@/types/delivery";
import { MealTypeDetailsHeader } from "./_components/MealTypeDetailsHeader";
import { MealTypeSubscriberList } from "./_components/MealTypeSubscriberList";
import { MealTypeSummaryCards } from "./_components/MealTypeSummaryCards";

const VALID_MEAL_TYPES: MealType[] = ["Breakfast", "Lunch", "Dinner"];

function isMealType(value: string): value is MealType {
  return VALID_MEAL_TYPES.includes(value as MealType);
}

type MealTypeDetailsPageProps = {
  params: Promise<{ id: string }>;
};

export default async function MealTypeDetailsPage({
  params,
}: MealTypeDetailsPageProps) {
  const { id } = await params;

  if (!isMealType(id)) {
    notFound();
  }

  const subscribers = CUSTOMERS.filter(
    (customer) =>
      customer.mealTypes.find((meal) => meal.type === id)?.status ===
      "Active"
  );

  const monthlyRevenue = CUSTOMERS.reduce(
    (sum, customer) => sum + getMealContribution(customer, id),
    0
  );

  return (
    <div className="flex flex-col gap-5 p-4">
      <MealTypeDetailsHeader mealType={id} />
      <MealTypeSummaryCards
        subscriberCount={subscribers.length}
        monthlyRevenue={monthlyRevenue}
      />
      <MealTypeSubscriberList subscribers={subscribers} mealType={id} />
    </div>
  );
}
