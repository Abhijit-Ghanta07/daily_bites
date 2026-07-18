import { authApi, unwrap } from "@/services/interceptor";
import type { MealPlan } from "@/types/meal-plan";
import type { Subscription, SubscriptionStatus } from "@/types/subscription";

export const getMealPlans = (search?: string) =>
  unwrap<MealPlan[]>(authApi.get("/meal-plans", { params: search ? { search } : undefined }));

export type GetSubscriptionsFilters = {
  status?: SubscriptionStatus;
  mealType?: string;
  search?: string;
};

// The overview list derives per-mealType subscriber counts/revenue from the
// active subscriptions.
export const getSubscriptions = (filters: GetSubscriptionsFilters = {}) =>
  unwrap<Subscription[]>(authApi.get("/subscriptions", { params: filters }));
