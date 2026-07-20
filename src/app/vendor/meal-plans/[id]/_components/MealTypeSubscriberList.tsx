"use client";

import Link from "next/link";
import { Search } from "lucide-react";
import { useState } from "react";

import { Input } from "@/components/ui/input";
import { useDebouncedValue } from "@/hooks/useDebouncedValue";
import {
  CUSTOMER_STATUS_STYLES,
  DIET_PREFERENCE_LABELS,
  DIET_PREFERENCE_STYLES,
  getInitials,
} from "@/lib/customer-display";
import { getMealContribution } from "@/lib/customer-pricing";
import { ROUTES } from "@/lib/routes";
import { cn } from "@/lib/utils";
import type { Customer, CustomerSubscriptionFormValues } from "@/types/customer";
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
      pricePerMeal: meal.price ?? meal.mealPlan.basePrice ?? 0,
    })),
    pricingMethod: subscription.pricingMethod,
    combinedMonthlyPrice: subscription.monthlyRate ?? 0,
  };
}

type Subscriber = {
  customer: Customer;
  contribution: number;
  // MONTHLY contribution is a genuine share of a flat monthly rate; PER_MEAL
  // contribution is just that one meal's per-serving price — different
  // units, so the row needs to know which one it's showing.
  pricingMethod: Subscription["pricingMethod"];
};

type MealTypeSubscriberListProps = {
  plan: MealPlan;
};

export function MealTypeSubscriberList({ plan }: MealTypeSubscriberListProps) {
  const [query, setQuery] = useState("");
  const debouncedQuery = useDebouncedValue(query);
  const mealType = plan.mealType;

  const { data: subscriptions, isLoading: loading } = useActiveSubscriptionsQuery(
    mealType !== null
      ? { mealType, search: debouncedQuery.trim() || undefined }
      : undefined
  );

  const subscribers: Subscriber[] =
    mealType === null
      ? []
      : (subscriptions ?? [])
          .filter((subscription): subscription is Subscription & { customer: Customer } =>
            Boolean(subscription.customer)
          )
          .map((subscription) => ({
            customer: subscription.customer,
            contribution: getMealContribution(toSubscriptionFormValues(subscription), mealType),
            pricingMethod: subscription.pricingMethod,
          }));

  // Custom plans (mealType === null) have no subscribers/revenue at all —
  // matches the old asMealType guard's intent of skipping this section.
  if (mealType === null) {
    return null;
  }

  return (
    <div className="flex flex-col gap-2">
      <h2 className="label-md text-on-surface-variant">Subscribers</h2>

      <div className="relative">
        <Search className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          type="search"
          placeholder="Search subscribers by name"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          className="pl-10"
        />
      </div>

      {loading ? (
        <p className="body-sm rounded-lg border border-border bg-card p-4 text-center text-on-surface-variant">
          Loading subscribers…
        </p>
      ) : subscribers.length === 0 ? (
        <p className="body-sm rounded-lg border border-border bg-card p-4 text-center text-on-surface-variant">
          {query
            ? "No subscribers match your search."
            : `No customers have ${mealType.toLowerCase()} active right now.`}
        </p>
      ) : (
        <div className="rounded-lg border border-border bg-card">
          {subscribers.map(({ customer, contribution, pricingMethod }, index) => {
            const contactLine = [customer.phone, customer.email, customer.address]
              .filter((field): field is string => Boolean(field))
              .join(" · ");

            return (
              <Link
                key={customer.id}
                href={ROUTES.VENDOR.CUSTOMER_DETAILS(String(customer.id))}
                className={cn(
                  "flex items-start gap-3 p-4 hover:bg-muted",
                  index < subscribers.length - 1 && "border-b border-border"
                )}
              >
                <div className="label-md flex size-10 shrink-0 items-center justify-center rounded-full bg-secondary-container text-on-secondary-container">
                  {getInitials(customer.name)}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="body-md text-on-surface">{customer.name}</p>
                    <span
                      className={cn(
                        "label-sm shrink-0 rounded-full px-2 py-0.5",
                        DIET_PREFERENCE_STYLES[customer.dietPreference]
                      )}
                    >
                      {DIET_PREFERENCE_LABELS[customer.dietPreference]}
                    </span>
                  </div>
                  {contactLine && (
                    <p className="body-sm truncate text-on-surface-variant">{contactLine}</p>
                  )}
                  <p className="body-sm text-on-surface-variant">
                    {formatCurrency(contribution)}/{pricingMethod === "MONTHLY" ? "mo" : "meal"}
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
            );
          })}
        </div>
      )}
    </div>
  );
}
