"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";

import { ROUTES } from "@/lib/routes";
import { ApiError } from "@/services/interceptor";
import type {
  Customer,
  CustomerMealTypeSelection,
  CustomerStatus,
} from "@/types/customer";
import type { MealType } from "@/types/delivery";
import type { PricingMethod } from "@/types/subscription";
import {
  useActiveSubscriptionQuery,
  useMealPlansQuery,
  useUpdateCustomerMutation,
} from "../_query/edit-customer-query";

const ALL_MEAL_TYPES: MealType[] = ["BREAKFAST", "LUNCH", "DINNER"];

export function useEditCustomerForm(customer: Customer) {
  const router = useRouter();

  const [avatarUrl, setAvatarUrl] = useState<string | null>(null);
  const [name, setName] = useState(customer.name);
  const [status, setStatus] = useState<CustomerStatus>(customer.status);
  const [phone, setPhone] = useState(customer.phone ?? "");
  const [address, setAddress] = useState(customer.address ?? "");
  const [note, setNote] = useState("");

  const [mealTypes, setMealTypes] = useState<CustomerMealTypeSelection[]>(
    ALL_MEAL_TYPES.map((type) => ({ type, active: false, monthlyPrice: 0 }))
  );
  const [pricingMethod, setPricingMethod] = useState<PricingMethod>("PER_MEAL");
  const [combinedMonthlyPrice, setCombinedMonthlyPrice] = useState(0);
  const [subscriptionId, setSubscriptionId] = useState<number | null>(null);

  const { data: subscription, isLoading: subscriptionLoading } =
    useActiveSubscriptionQuery(customer.id);
  const { data: mealPlans } = useMealPlansQuery();
  const updateCustomerMutation = useUpdateCustomerMutation();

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

  useEffect(() => {
    if (subscriptionLoading) return;

    if (subscription) {
      // One-time hydration of independently-editable form fields from the
      // fetched subscription — these fork from `subscription` here and the
      // vendor can then freely edit them, so they can't be purely derived.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setSubscriptionId(subscription.id);
      setPricingMethod(subscription.pricingMethod);
      setCombinedMonthlyPrice(subscription.monthlyRate ?? 0);
      setMealTypes(
        ALL_MEAL_TYPES.map((type) => {
          const meal = subscription.meals.find((item) => item.mealType === type);
          return {
            type,
            active: Boolean(meal),
            monthlyPrice: meal?.price ?? meal?.mealPlan.basePrice ?? 0,
          };
        })
      );
    } else {
      setSubscriptionId(null);
    }
  }, [subscription, subscriptionLoading]);

  async function saveChanges() {
    try {
      await updateCustomerMutation.mutateAsync({
        id: customer.id,
        profile: { name, phone, address, note, avatarUrl },
        status,
        subscription: { mealTypes, pricingMethod, combinedMonthlyPrice },
        subscriptionId,
      });
      router.push(ROUTES.VENDOR.CUSTOMER_DETAILS(String(customer.id)));
    } catch {
      // error state is surfaced via updateCustomerMutation.error below
    }
  }

  const submitError = updateCustomerMutation.error
    ? updateCustomerMutation.error instanceof ApiError
      ? updateCustomerMutation.error.message
      : "Unable to save changes. Please try again."
    : null;

  return {
    avatarUrl,
    setAvatarUrl,
    name,
    setName,
    status,
    setStatus,
    phone,
    setPhone,
    address,
    setAddress,
    note,
    setNote,
    mealTypes,
    setMealTypes,
    pricingMethod,
    setPricingMethod,
    combinedMonthlyPrice,
    setCombinedMonthlyPrice,
    suggestedPrices,
    isSubmitting: updateCustomerMutation.isPending,
    submitError,
    saveChanges,
  };
}
