import { authApi, unwrap } from "@/services/interceptor";
import type { MealPlan } from "@/types/meal-plan";
import type { Subscription, SubscriptionStatus } from "@/types/subscription";

export const getMealPlans = () => unwrap<MealPlan[]>(authApi.get("/meal-plans"));

// The overview list derives per-mealType subscriber counts/revenue from the
// active subscriptions.
export const getSubscriptions = (status?: SubscriptionStatus) =>
  unwrap<Subscription[]>(authApi.get("/subscriptions", { params: status ? { status } : undefined }));
