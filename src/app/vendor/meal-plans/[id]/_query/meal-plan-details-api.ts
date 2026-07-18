import { authApi, unwrap } from "@/services/interceptor";
import type { Customer } from "@/types/customer";
import type { MealPlan } from "@/types/meal-plan";
import type { Subscription, SubscriptionStatus } from "@/types/subscription";

// There is no GET /meal-plans/:id endpoint — details pages fetch the full
// (small) list and find the plan client-side.
export const getMealPlans = () => unwrap<MealPlan[]>(authApi.get("/meal-plans"));

export const getSubscriptions = (status?: SubscriptionStatus) =>
  unwrap<Subscription[]>(authApi.get("/subscriptions", { params: status ? { status } : undefined }));

// Subscription responses don't include the customer relation, so the
// subscriber list joins against the customer list client-side.
export const getCustomers = () => unwrap<Customer[]>(authApi.get("/customers"));

export const deleteMealPlan = (id: number) => unwrap<null>(authApi.delete(`/meal-plans/${id}`));
