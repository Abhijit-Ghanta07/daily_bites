"use client";

import type { MealType } from "@/types/delivery";
import type { MealPlan } from "@/types/meal-plan";
import { useActiveSubscriptionsQuery } from "../_query/meal-plans-query";
import { MealPlanOverviewCard } from "./MealPlanOverviewCard";

export type MealPlanStats = {
  subscriberCount: number;
};

type MealPlanOverviewListProps = {
  mealPlans: MealPlan[];
};

export function MealPlanOverviewList({ mealPlans }: MealPlanOverviewListProps) {
  const { data: subscriptions } = useActiveSubscriptionsQuery();

  function getStatsForMealType(mealType: MealType | null): MealPlanStats | null {
    if (mealType === null || !subscriptions) {
      return null;
    }

    const relevant = subscriptions.filter((subscription) =>
      subscription.meals.some((meal) => meal.mealType === mealType)
    );

    return { subscriberCount: relevant.length };
  }

  if (mealPlans.length === 0) {
    return (
      <p className="body-sm rounded-lg border border-border bg-card p-4 text-center text-on-surface-variant">
        No meal plans yet.
      </p>
    );
  }

  return (
    <div className="flex flex-col gap-3">
      {mealPlans.map((plan) => (
        <MealPlanOverviewCard
          key={plan.id}
          plan={plan}
          stats={getStatsForMealType(plan.mealType)}
        />
      ))}
    </div>
  );
}
