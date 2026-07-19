import { authApi, unwrap } from "@/services/interceptor";
import type {
  Customer,
  CustomerProfileFormValues,
  CustomerSubscriptionFormValues,
  DietPreference,
} from "@/types/customer";
import type { MealType } from "@/types/delivery";
import type { MealPlan } from "@/types/meal-plan";
import type { PricingMethod, Subscription } from "@/types/subscription";

export type CreateCustomerInput = {
  name: string;
  phone?: string;
  whatsappNumber?: string;
  email?: string;
  address?: string;
  note?: string;
  dietPreference?: DietPreference;
  advanceAmount?: number;
};

export type SubscriptionMealInput = {
  mealType: MealType;
  price?: number;
};

export type CreateSubscriptionInput = {
  customerId: number;
  meals: SubscriptionMealInput[];
  pricingMethod: PricingMethod;
  monthlyRate?: number;
  startDate?: string;
};

// Used to seed the meal-type selections and suggested default prices.
export const getMealPlans = () => unwrap<MealPlan[]>(authApi.get("/meal-plans"));

const createCustomerRequest = (input: CreateCustomerInput) =>
  unwrap<Customer>(authApi.post("/customers", input));

const createSubscriptionRequest = (input: CreateSubscriptionInput) =>
  unwrap<Subscription>(authApi.post("/subscriptions", input));

export type CreateCustomerWithSubscriptionInput = {
  profile: CustomerProfileFormValues;
  subscription: CustomerSubscriptionFormValues;
  // Kept separate from `subscription` since that type is also reused by
  // pure pricing-calculation helpers that have no notion of a start date.
  mealStartDate: string;
};

/**
 * Creates the customer first, then (if the vendor turned on at least one
 * meal type) creates their subscription. There's no backend transaction
 * spanning both calls — if the subscription call fails, the customer has
 * already been persisted; callers surface the error but don't roll back.
 */
export async function createCustomerWithSubscription({
  profile,
  subscription,
  mealStartDate,
}: CreateCustomerWithSubscriptionInput): Promise<Customer> {
  const customer = await createCustomerRequest({
    name: profile.name,
    phone: profile.phone.trim() || undefined,
    whatsappNumber: profile.whatsappNumber.trim() || undefined,
    email: profile.email.trim() || undefined,
    address: profile.address.trim() || undefined,
    note: profile.note.trim() || undefined,
    dietPreference: profile.dietPreference,
    advanceAmount: profile.advanceAmount.trim() ? Number(profile.advanceAmount) : undefined,
  });

  const activeMealTypes = subscription.mealTypes.filter((meal) => meal.active);

  if (activeMealTypes.length > 0) {
    await createSubscriptionRequest({
      customerId: customer.id,
      meals: activeMealTypes.map((meal) => ({
        mealType: meal.type,
        price: meal.monthlyPrice,
      })),
      pricingMethod: subscription.pricingMethod,
      monthlyRate:
        subscription.pricingMethod === "MONTHLY"
          ? subscription.combinedMonthlyPrice
          : undefined,
      startDate: mealStartDate,
    });
  }

  return customer;
}
