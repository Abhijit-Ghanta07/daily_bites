import type { CustomerSubscriptionFormValues } from "@/types/customer";
import type { MealType } from "@/types/delivery";
import type { PricingMethod } from "@/types/subscription";

// MONTHLY is a real flat monthly rate. PER_MEAL prices are billed as
// unitPrice × actual delivered count, so summing them only ever adds up to
// "one of each active meal" — a per-day figure, not a knowable monthly total
// (that depends on how many days actually get delivered). Callers must label
// the two differently rather than calling both "/mo".
export function getCustomerPricingUnit(pricingMethod: PricingMethod): "mo" | "day" {
  return pricingMethod === "MONTHLY" ? "mo" : "day";
}

export function getCustomerPricingTotal(subscription: CustomerSubscriptionFormValues): number {
  if (subscription.pricingMethod === "MONTHLY") {
    return subscription.combinedMonthlyPrice;
  }

  return subscription.mealTypes
    .filter((meal) => meal.active)
    .reduce((sum, meal) => sum + meal.pricePerMeal, 0);
}

export function getActiveMealTypes(subscription: Pick<CustomerSubscriptionFormValues, "mealTypes">): MealType[] {
  return subscription.mealTypes.filter((meal) => meal.active).map((meal) => meal.type);
}

/**
 * How much of a customer's bill is attributable to a single meal type. For
 * PER_MEAL pricing this is just that meal's own per-meal price; for MONTHLY
 * pricing the flat total is split evenly across active meals.
 */
export function getMealContribution(subscription: CustomerSubscriptionFormValues, type: MealType): number {
  const meal = subscription.mealTypes.find((item) => item.type === type);
  if (!meal || !meal.active) {
    return 0;
  }

  if (subscription.pricingMethod === "MONTHLY") {
    const activeCount = getActiveMealTypes(subscription).length;
    return activeCount > 0 ? subscription.combinedMonthlyPrice / activeCount : 0;
  }

  return meal.pricePerMeal;
}
