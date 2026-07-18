"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import { MEAL_TYPE_BASE_PRICES } from "@/lib/mock-data/meal-type-prices";
import { ROUTES } from "@/lib/routes";
import type { CustomerMealType, CustomerPricingMode } from "@/types/customer";
import { createCustomer } from "../_query/createCustomer";

const DEFAULT_MEAL_TYPES: CustomerMealType[] = [
  { type: "Breakfast", status: "Stopped", monthlyPrice: 0 },
  {
    type: "Lunch",
    status: "Active",
    monthlyPrice: MEAL_TYPE_BASE_PRICES.Lunch,
  },
  { type: "Dinner", status: "Stopped", monthlyPrice: 0 },
];

export function useAddCustomerForm() {
  const router = useRouter();
  const [avatarUrl, setAvatarUrl] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [note, setNote] = useState("");
  const [mealTypes, setMealTypes] = useState<CustomerMealType[]>(
    DEFAULT_MEAL_TYPES
  );
  const [pricingMode, setPricingMode] = useState<CustomerPricingMode>(
    "individual"
  );
  const [combinedMonthlyPrice, setCombinedMonthlyPrice] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function submit() {
    if (!name.trim()) return;
    setIsSubmitting(true);
    await createCustomer({
      name,
      phone,
      address,
      note,
      avatarUrl,
      mealTypes,
      pricingMode,
      combinedMonthlyPrice,
    });
    setIsSubmitting(false);
    router.push(ROUTES.CUSTOMERS);
  }

  return {
    avatarUrl,
    setAvatarUrl,
    name,
    setName,
    phone,
    setPhone,
    address,
    setAddress,
    note,
    setNote,
    mealTypes,
    setMealTypes,
    pricingMode,
    setPricingMode,
    combinedMonthlyPrice,
    setCombinedMonthlyPrice,
    isSubmitting,
    submit,
  };
}
