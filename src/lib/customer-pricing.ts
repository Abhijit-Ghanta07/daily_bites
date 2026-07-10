import type { Customer } from "@/types/customer";
import type { MealType } from "@/types/delivery";

type CustomerMealPricing = Pick<
  Customer,
  "mealTypes" | "pricingMode" | "combinedMonthlyPrice"
>;

export function getCustomerMonthlyTotal(customer: CustomerMealPricing): number {
  if (customer.pricingMode === "combined") {
    return customer.combinedMonthlyPrice;
  }

  return customer.mealTypes
    .filter((meal) => meal.status === "Active")
    .reduce((sum, meal) => sum + meal.monthlyPrice, 0);
}

export function getActiveMealTypes(
  customer: Pick<Customer, "mealTypes">
): MealType[] {
  return customer.mealTypes
    .filter((meal) => meal.status === "Active")
    .map((meal) => meal.type);
}

/**
 * How much of a customer's monthly bill is attributable to a single meal
 * type. For individual pricing this is just that meal's own price; for
 * combined pricing the total is split evenly across active meals.
 */
export function getMealContribution(
  customer: CustomerMealPricing,
  type: MealType
): number {
  const meal = customer.mealTypes.find((item) => item.type === type);
  if (!meal || meal.status !== "Active") {
    return 0;
  }

  if (customer.pricingMode === "combined") {
    const activeCount = getActiveMealTypes(customer).length;
    return activeCount > 0 ? customer.combinedMonthlyPrice / activeCount : 0;
  }

  return meal.monthlyPrice;
}
