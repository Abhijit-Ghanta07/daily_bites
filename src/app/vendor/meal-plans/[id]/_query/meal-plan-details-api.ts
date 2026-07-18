import { authApi, unwrap } from "@/services/interceptor";
import type { MealPlan } from "@/types/meal-plan";
import type { Subscription, SubscriptionStatus } from "@/types/subscription";

// There is no GET /meal-plans/:id endpoint — details pages fetch the full
// (small) list and find the plan client-side.
export const getMealPlans = () => unwrap<MealPlan[]>(authApi.get("/meal-plans"));

export type GetSubscriptionsFilters = {
  status?: SubscriptionStatus;
  mealType?: string;
  search?: string;
};

// The list endpoint includes the customer relation, so the subscriber list
// no longer needs a separate customer fetch + client-side join.
export const getSubscriptions = (filters: GetSubscriptionsFilters = {}) =>
  unwrap<Subscription[]>(authApi.get("/subscriptions", { params: filters }));

export const deleteMealPlan = (id: number) => unwrap<null>(authApi.delete(`/meal-plans/${id}`));
