import { ApiError, authApi, unwrap } from "@/services/interceptor";
import type {
  Customer,
  CustomerProfileFormValues,
  CustomerStatus,
  CustomerSubscriptionFormValues,
  DietPreference,
} from "@/types/customer";
import type { MealType } from "@/types/delivery";
import type { MealPlan } from "@/types/meal-plan";
import type { PricingMethod, Subscription, SubscriptionStatus } from "@/types/subscription";

export type UpdateCustomerInput = {
  name?: string;
  phone?: string;
  whatsappNumber?: string;
  email?: string;
  address?: string;
  note?: string;
  dietPreference?: DietPreference;
  advanceAmount?: number;
  status?: CustomerStatus;
};

export type SubscriptionMealInput = {
  mealType: MealType;
  price?: number;
};

export type UpdateSubscriptionInput = {
  meals?: SubscriptionMealInput[];
  pricingMethod?: PricingMethod;
  monthlyRate?: number;
  status?: SubscriptionStatus;
  startDate?: string;
};

export const getCustomer = (id: number) => unwrap<Customer>(authApi.get(`/customers/${id}`));

export const getMealPlans = () => unwrap<MealPlan[]>(authApi.get("/meal-plans"));

// A customer with no subscription yet 404s on this endpoint — that's an
// expected state, not an error, so it resolves to null.
export const getActiveSubscriptionOrNull = async (customerId: number): Promise<Subscription | null> => {
  try {
    return await unwrap<Subscription>(authApi.get(`/subscriptions/${customerId}`));
  } catch (error) {
    if (error instanceof ApiError && error.statusCode === 404) {
      return null;
    }
    throw error;
  }
};

const updateCustomerRequest = (id: number, input: UpdateCustomerInput) =>
  unwrap<Customer>(authApi.patch(`/customers/${id}`, input));

const updateSubscriptionRequest = (id: number, input: UpdateSubscriptionInput) =>
  unwrap<Subscription>(authApi.patch(`/subscriptions/${id}`, input));

const createSubscriptionRequest = (input: {
  customerId: number;
  meals: SubscriptionMealInput[];
  pricingMethod: PricingMethod;
  monthlyRate?: number;
  startDate?: string;
}) => unwrap<Subscription>(authApi.post("/subscriptions", input));

export type UpdateCustomerWithSubscriptionInput = {
  id: number;
  profile: CustomerProfileFormValues;
  status: CustomerStatus;
  subscription: CustomerSubscriptionFormValues;
  // Kept separate from `subscription` since that type is also reused by
  // pure pricing-calculation helpers that have no notion of a start date.
  mealStartDate: string;
  // null when the customer has no existing subscription yet.
  subscriptionId: number | null;
};

/**
 * Always updates the customer profile/status. Additionally saves the
 * meal-type/pricing selection: via updateSubscription if a subscription
 * already exists, or via createSubscription if this is the first time the
 * vendor has turned on a meal type for this customer. There's no backend
 * transaction spanning both calls; a failure on the subscription call is
 * surfaced to the caller without rolling back the customer update.
 */
export async function updateCustomerWithSubscription({
  id,
  profile,
  status,
  subscription,
  mealStartDate,
  subscriptionId,
}: UpdateCustomerWithSubscriptionInput) {
  await updateCustomerRequest(id, {
    name: profile.name,
    phone: profile.phone.trim() || undefined,
    whatsappNumber: profile.whatsappNumber.trim() || undefined,
    email: profile.email.trim() || undefined,
    address: profile.address.trim() || undefined,
    note: profile.note.trim() || undefined,
    dietPreference: profile.dietPreference,
    advanceAmount: profile.advanceAmount.trim() ? Number(profile.advanceAmount) : undefined,
    status,
  });

  const activeMeals = subscription.mealTypes.filter((meal) => meal.active);
  const meals = activeMeals.map((meal) => ({
    mealType: meal.type,
    price: meal.pricePerMeal,
  }));
  const monthlyRate =
    subscription.pricingMethod === "MONTHLY"
      ? subscription.combinedMonthlyPrice
      : undefined;

  if (subscriptionId) {
    await updateSubscriptionRequest(subscriptionId, {
      meals,
      pricingMethod: subscription.pricingMethod,
      monthlyRate,
      startDate: mealStartDate,
    });
  } else if (activeMeals.length > 0) {
    await createSubscriptionRequest({
      customerId: id,
      meals,
      pricingMethod: subscription.pricingMethod,
      monthlyRate,
      startDate: mealStartDate,
    });
  }
}
