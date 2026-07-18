import type { MealType } from "@/types/delivery";
import type { PricingMethod } from "@/types/subscription";

export type CustomerStatus = "ACTIVE" | "PAUSED";

export type Customer = {
  id: number;
  name: string;
  phone: string | null;
  whatsappNumber: string | null;
  email: string | null;
  address: string | null;
  status: CustomerStatus;
  createdAt: string;
  updatedAt: string;
};

// The backend has no `note`/`avatarUrl` columns on Customer — these stay as
// local, unpersisted form fields for now (avatarUrl has no upload endpoint
// either), kept separate from the API-aligned `Customer` type above.
export type CustomerProfileFormValues = {
  name: string;
  phone: string;
  address: string;
  note: string;
  avatarUrl: string | null;
};

// Pricing/meal-selection UI state for the add/edit customer forms — on the
// backend this data lives on the customer's Subscription, not on Customer
// itself, so it's assembled from Subscription + SubscriptionMeal separately.
export type CustomerMealTypeSelection = {
  type: MealType;
  active: boolean;
  monthlyPrice: number;
};

export type CustomerSubscriptionFormValues = {
  mealTypes: CustomerMealTypeSelection[];
  pricingMethod: PricingMethod;
  combinedMonthlyPrice: number;
};
