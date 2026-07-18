import type { Customer } from "@/types/customer";
import type { MealPlan } from "@/types/meal-plan";
import type { MealType } from "@/types/delivery";

export type PricingMethod = "PER_MEAL" | "MONTHLY";

export type SubscriptionStatus = "ACTIVE" | "PAUSED" | "CANCELLED";

export type SubscriptionMeal = {
  id: number;
  subscriptionId: number;
  mealType: MealType;
  price: number | null;
  mealPlan: MealPlan;
};

export type Subscription = {
  id: number;
  customerId: number;
  pricingMethod: PricingMethod;
  monthlyRate: number | null;
  status: SubscriptionStatus;
  startDate: string;
  endDate: string | null;
  meals: SubscriptionMeal[];
  // Only present on the global list endpoint (GET /subscriptions) — customer-
  // scoped endpoints (single active subscription, history) omit it.
  customer?: Customer;
};
