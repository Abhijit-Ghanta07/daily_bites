"use client";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { getMealContribution } from "@/lib/customer-pricing";
import type { CustomerSubscriptionFormValues } from "@/types/customer";
import type { MealPlan } from "@/types/meal-plan";
import type { Subscription } from "@/types/subscription";
import { useActiveSubscriptionsQuery } from "../_query/meal-plan-details-query";

function formatCurrency(amount: number) {
  return `₹${amount.toLocaleString("en-IN")}`;
}

// Builds the CustomerSubscriptionFormValues shape that @/lib/customer-pricing
// helpers expect, out of a raw Subscription from the API.
function toSubscriptionFormValues(subscription: Subscription): CustomerSubscriptionFormValues {
  return {
    mealTypes: subscription.meals.map((meal) => ({
      type: meal.mealType,
      active: true,
      monthlyPrice: meal.price ?? meal.mealPlan.basePrice ?? 0,
    })),
    pricingMethod: subscription.pricingMethod,
    combinedMonthlyPrice: subscription.monthlyRate ?? 0,
  };
}

type MealTypeSummaryCardsProps = {
  plan: MealPlan;
};

export function MealTypeSummaryCards({ plan }: MealTypeSummaryCardsProps) {
  const { data: subscriptions } = useActiveSubscriptionsQuery();

  // Custom plans (mealType === null) have no subscribers/revenue — nothing to show.
  if (plan.mealType === null) {
    return null;
  }

  const mealType = plan.mealType;
  const relevant = (subscriptions ?? []).filter((subscription) =>
    subscription.meals.some((meal) => meal.mealType === mealType)
  );

  const monthlyRevenue = relevant.reduce(
    (sum, subscription) =>
      sum + getMealContribution(toSubscriptionFormValues(subscription), mealType),
    0
  );

  return (
    <div className="grid grid-cols-2 gap-3">
      <Card>
        <CardHeader>
          <CardTitle className="label-md text-on-surface-variant">
            Subscribers
          </CardTitle>
        </CardHeader>
        <CardContent>
          <span className="headline-sm text-on-surface">
            {relevant.length}
          </span>
        </CardContent>
      </Card>

      <Card className="border-secondary-container bg-secondary-container/25">
        <CardHeader>
          <CardTitle className="label-md text-on-secondary-container">
            Monthly Revenue
          </CardTitle>
        </CardHeader>
        <CardContent>
          <span className="headline-sm text-on-surface">
            {formatCurrency(monthlyRevenue)}
          </span>
        </CardContent>
      </Card>
    </div>
  );
}
