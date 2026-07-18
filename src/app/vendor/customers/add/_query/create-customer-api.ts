import { authApi, unwrap } from "@/services/interceptor";
import type {
  Customer,
  CustomerProfileFormValues,
  CustomerSubscriptionFormValues,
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
}: CreateCustomerWithSubscriptionInput): Promise<Customer> {
  const customer = await createCustomerRequest({
    name: profile.name,
    phone: profile.phone.trim() || undefined,
    address: profile.address.trim() || undefined,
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
    });
  }

  return customer;
}
