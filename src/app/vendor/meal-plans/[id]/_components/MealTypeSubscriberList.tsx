"use client";

import Link from "next/link";

import { CUSTOMER_STATUS_STYLES, getInitials } from "@/lib/customer-display";
import { getMealContribution } from "@/lib/customer-pricing";
import { ROUTES } from "@/lib/routes";
import { cn } from "@/lib/utils";
import type { Customer, CustomerSubscriptionFormValues } from "@/types/customer";
import type { MealPlan } from "@/types/meal-plan";
import type { Subscription } from "@/types/subscription";
import { useActiveSubscriptionsQuery, useCustomersQuery } from "../_query/meal-plan-details-query";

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

type Subscriber = {
  customer: Customer;
  contribution: number;
};

type MealTypeSubscriberListProps = {
  plan: MealPlan;
};

export function MealTypeSubscriberList({ plan }: MealTypeSubscriberListProps) {
  const { data: subscriptions, isLoading: subscriptionsLoading } = useActiveSubscriptionsQuery();
  const { data: customers, isLoading: customersLoading } = useCustomersQuery();

  // Custom plans (mealType === null) have no subscribers/revenue at all —
  // matches the old asMealType guard's intent of skipping this section.
  if (plan.mealType === null) {
    return null;
  }

  const mealType = plan.mealType;
  const loading = subscriptionsLoading || customersLoading;

  const subscribers: Subscriber[] = (subscriptions ?? [])
    .filter((subscription) =>
      subscription.meals.some((meal) => meal.mealType === mealType)
    )
    .map((subscription) => {
      const customer = (customers ?? []).find((item) => item.id === subscription.customerId);
      if (!customer) return null;
      return {
        customer,
        contribution: getMealContribution(toSubscriptionFormValues(subscription), mealType),
      };
    })
    .filter((entry): entry is Subscriber => entry !== null);

  return (
    <div>
      <h2 className="label-md mb-2 text-on-surface-variant">Subscribers</h2>

      {loading ? (
        <p className="body-sm rounded-lg border border-border bg-card p-4 text-center text-on-surface-variant">
          Loading subscribers…
        </p>
      ) : subscribers.length === 0 ? (
        <p className="body-sm rounded-lg border border-border bg-card p-4 text-center text-on-surface-variant">
          No customers have {mealType.toLowerCase()} active right now.
        </p>
      ) : (
        <div className="rounded-lg border border-border bg-card">
          {subscribers.map(({ customer, contribution }, index) => (
            <Link
              key={customer.id}
              href={ROUTES.VENDOR.CUSTOMER_EDIT(String(customer.id))}
              className={cn(
                "flex items-center gap-3 p-4 hover:bg-muted",
                index < subscribers.length - 1 && "border-b border-border"
              )}
            >
              <div className="label-md flex size-10 shrink-0 items-center justify-center rounded-full bg-secondary-container text-on-secondary-container">
                {getInitials(customer.name)}
              </div>
              <div className="min-w-0 flex-1">
                <p className="body-md text-on-surface">{customer.name}</p>
                <p className="body-sm truncate text-on-surface-variant">
                  {formatCurrency(contribution)}/mo
                </p>
              </div>
              <span
                className={cn(
                  "label-sm shrink-0 rounded-full px-2.5 py-1",
                  CUSTOMER_STATUS_STYLES[customer.status]
                )}
              >
                {customer.status}
              </span>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
