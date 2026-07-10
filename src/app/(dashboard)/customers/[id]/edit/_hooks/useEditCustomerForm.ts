"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import { ROUTES } from "@/lib/routes";
import type {
  Customer,
  CustomerMealType,
  CustomerPricingMode,
  CustomerStatus,
} from "@/types/customer";
import { updateCustomer } from "../_query/updateCustomer";

export function useEditCustomerForm(customer: Customer) {
  const router = useRouter();
  const [avatarUrl, setAvatarUrl] = useState(customer.avatarUrl);
  const [name, setName] = useState(customer.name);
  const [status, setStatus] = useState<CustomerStatus>(customer.status);
  const [phone, setPhone] = useState(customer.phone);
  const [address, setAddress] = useState(customer.address);
  const [note, setNote] = useState(customer.note);
  const [mealTypes, setMealTypes] = useState<CustomerMealType[]>(
    customer.mealTypes
  );
  const [pricingMode, setPricingMode] = useState<CustomerPricingMode>(
    customer.pricingMode
  );
  const [combinedMonthlyPrice, setCombinedMonthlyPrice] = useState(
    customer.combinedMonthlyPrice
  );
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function saveChanges() {
    setIsSubmitting(true);
    await updateCustomer({
      id: customer.id,
      name,
      status,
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
    pricingMode,
    setPricingMode,
    combinedMonthlyPrice,
    setCombinedMonthlyPrice,
    isSubmitting,
    saveChanges,
  };
}
