"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";

import { ROUTES } from "@/lib/routes";
import { ApiError } from "@/services/interceptor";
import type {
  CustomerMealTypeSelection,
  CustomerProfileFormValues,
} from "@/types/customer";
import type { MealType } from "@/types/delivery";
import type { PricingMethod } from "@/types/subscription";
import { useCreateCustomerMutation, useMealPlansQuery } from "../_query/create-customer-query";

const ALL_MEAL_TYPES: MealType[] = ["BREAKFAST", "LUNCH", "DINNER"];

function toISODate(date: Date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(
    date.getDate()
  ).padStart(2, "0")}`;
}

export function useAddCustomerForm() {
  const router = useRouter();
  const { data: mealPlans } = useMealPlansQuery();
  const createCustomerMutation = useCreateCustomerMutation();

  const [profile, setProfile] = useState<CustomerProfileFormValues>({
    name: "",
    phone: "",
    whatsappSameAsPhone: true,
    whatsappNumber: "",
    email: "",
    address: "",
    note: "",
    dietPreference: "EITHER",
    advanceAmount: "",
  });

  const [mealTypes, setMealTypes] = useState<CustomerMealTypeSelection[]>([]);
  const [pricingMethod, setPricingMethod] = useState<PricingMethod>("PER_MEAL");
  const [combinedMonthlyPrice, setCombinedMonthlyPrice] = useState(0);
  const [mealStartDate, setMealStartDate] = useState(() => toISODate(new Date()));

  // Suggested default price per meal type comes straight from the vendor's
  // configured meal plans — purely derived, never edited.
  const suggestedPrices = useMemo(() => {
    const suggested: Partial<Record<MealType, number>> = {};
    for (const type of ALL_MEAL_TYPES) {
      const plan = mealPlans?.find((item) => item.mealType === type);
      if (plan?.basePrice != null) {
        suggested[type] = plan.basePrice;
      }
    }
    return suggested;
  }, [mealPlans]);

  // Seed the editable meal-type selections once when plans first load — one
  // selection per BREAKFAST/LUNCH/DINNER plan that actually exists. A ref
  // guard keeps later refetches from clobbering the vendor's edits.
  const hasSeededSelections = useRef(false);
  useEffect(() => {
    if (hasSeededSelections.current || !mealPlans) return;
    hasSeededSelections.current = true;

    const selections: CustomerMealTypeSelection[] = [];
    for (const type of ALL_MEAL_TYPES) {
      const plan = mealPlans.find((item) => item.mealType === type);
      if (!plan) continue;
      selections.push({ type, active: false, monthlyPrice: plan.basePrice ?? 0 });
    }

    setMealTypes(selections);
  }, [mealPlans]);

  function updateProfile<K extends keyof CustomerProfileFormValues>(
    key: K,
    value: CustomerProfileFormValues[K]
  ) {
    setProfile((prev) => ({ ...prev, [key]: value }));
  }

  async function submit() {
    if (!profile.name.trim()) return;

    try {
      await createCustomerMutation.mutateAsync({
        profile: {
          ...profile,
          whatsappNumber: profile.whatsappSameAsPhone ? profile.phone : profile.whatsappNumber,
        },
        subscription: { mealTypes, pricingMethod, combinedMonthlyPrice },
        mealStartDate,
      });
      router.push(ROUTES.VENDOR.CUSTOMERS);
    } catch {
      // error state is surfaced via createCustomerMutation.error below
    }
  }

  const submitError = createCustomerMutation.error
    ? createCustomerMutation.error instanceof ApiError
      ? createCustomerMutation.error.message
      : "Unable to save customer. Please try again."
    : null;

  return {
    name: profile.name,
    setName: (value: string) => updateProfile("name", value),
    phone: profile.phone,
    setPhone: (value: string) => updateProfile("phone", value),
    whatsappSameAsPhone: profile.whatsappSameAsPhone,
    setWhatsappSameAsPhone: (value: boolean) => updateProfile("whatsappSameAsPhone", value),
    whatsappNumber: profile.whatsappNumber,
    setWhatsappNumber: (value: string) => updateProfile("whatsappNumber", value),
    email: profile.email,
    setEmail: (value: string) => updateProfile("email", value),
    address: profile.address,
    setAddress: (value: string) => updateProfile("address", value),
    note: profile.note,
    setNote: (value: string) => updateProfile("note", value),
    dietPreference: profile.dietPreference,
    setDietPreference: (value: CustomerProfileFormValues["dietPreference"]) =>
      updateProfile("dietPreference", value),
    advanceAmount: profile.advanceAmount,
    setAdvanceAmount: (value: string) => updateProfile("advanceAmount", value),
    mealTypes,
    setMealTypes,
    pricingMethod,
    setPricingMethod,
    combinedMonthlyPrice,
    setCombinedMonthlyPrice,
    mealStartDate,
    setMealStartDate,
    suggestedPrices,
    isSubmitting: createCustomerMutation.isPending,
    submitError,
    submit,
  };
}
