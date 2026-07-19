"use client";

import { getMealContribution } from "@/lib/customer-pricing";
import type { CustomerSubscriptionFormValues } from "@/types/customer";
import type { MealType } from "@/types/delivery";
import type { MealPlan } from "@/types/meal-plan";
import type { Subscription } from "@/types/subscription";
import { useActiveSubscriptionsQuery } from "../_query/meal-plans-query";
import { MealPlanOverviewCard } from "./MealPlanOverviewCard";

// Builds the CustomerSubscriptionFormValues shape that @/lib/customer-pricing
// helpers expect, out of a raw Subscription from the API (which has no such
// shape of its own).
function toSubscriptionFormValues(subscription: Subscription): CustomerSubscriptionFormValues {
  return {
    mealTypes: subscription.meals.map((meal) => ({
      type: meal.mealType,
      active: true,
      pricePerMeal: meal.price ?? meal.mealPlan.basePrice ?? 0,
    })),
    pricingMethod: subscription.pricingMethod,
    combinedMonthlyPrice: subscription.monthlyRate ?? 0,
  };
}

export type MealPlanStats = {
  subscriberCount: number;
  // Mixes genuinely-monthly amounts (MONTHLY subscribers) with per-meal
  // prices (PER_MEAL subscribers) — an approximate figure, not a guaranteed
  // monthly total.
  revenue: number;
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

    const revenue = relevant.reduce(
      (sum, subscription) =>
        sum + getMealContribution(toSubscriptionFormValues(subscription), mealType),
      0
    );

    return { subscriberCount: relevant.length, revenue };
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
