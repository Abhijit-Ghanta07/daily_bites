import type { CustomerSubscriptionFormValues } from "@/types/customer";
import type { MealType } from "@/types/delivery";

export function getCustomerMonthlyTotal(subscription: CustomerSubscriptionFormValues): number {
  if (subscription.pricingMethod === "MONTHLY") {
    return subscription.combinedMonthlyPrice;
  }

  return subscription.mealTypes
    .filter((meal) => meal.active)
    .reduce((sum, meal) => sum + meal.monthlyPrice, 0);
}

export function getActiveMealTypes(subscription: Pick<CustomerSubscriptionFormValues, "mealTypes">): MealType[] {
  return subscription.mealTypes.filter((meal) => meal.active).map((meal) => meal.type);
}

/**
 * How much of a customer's monthly bill is attributable to a single meal
 * type. For PER_MEAL pricing this is just that meal's own price; for MONTHLY
 * pricing the total is split evenly across active meals.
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

  return meal.monthlyPrice;
}
