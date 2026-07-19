import type { MealType } from "@/types/delivery";
import type { PricingMethod } from "@/types/subscription";

export type CustomerStatus = "ACTIVE" | "PAUSED";

export type DietPreference = "VEG" | "NON_VEG" | "EITHER";

export type Customer = {
  id: number;
  name: string;
  phone: string | null;
  whatsappNumber: string | null;
  email: string | null;
  address: string | null;
  note: string | null;
  dietPreference: DietPreference;
  advanceAmount: number | null;
  status: CustomerStatus;
  createdAt: string;
  updatedAt: string;
};

export type CustomerProfileFormValues = {
  name: string;
  phone: string;
  // The WhatsApp number is very often identical to the phone number, so the
  // form offers a "same as phone" toggle instead of always requiring a
  // second entry — whatsappNumber only matters when this is false.
  whatsappSameAsPhone: boolean;
  whatsappNumber: string;
  email: string;
  address: string;
  note: string;
  dietPreference: DietPreference;
  advanceAmount: string;
};

// Pricing/meal-selection UI state for the add/edit customer forms — on the
// backend this data lives on the customer's Subscription, not on Customer
// itself, so it's assembled from Subscription + SubscriptionMeal separately.
export type CustomerMealTypeSelection = {
  type: MealType;
  active: boolean;
  // Always a per-meal rate — the backend bills PER_MEAL subscriptions as
  // unitPrice × actual delivered count, never as a flat monthly amount.
  pricePerMeal: number;
};

export type CustomerSubscriptionFormValues = {
  mealTypes: CustomerMealTypeSelection[];
  pricingMethod: PricingMethod;
  combinedMonthlyPrice: number;
};
