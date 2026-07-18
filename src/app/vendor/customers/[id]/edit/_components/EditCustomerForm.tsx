"use client";

import { Button } from "@/components/ui/button";
import type { Customer } from "@/types/customer";
import { useEditCustomerForm } from "../_hooks/useEditCustomerForm";
import { CustomerMealTypesCard } from "./CustomerMealTypesCard";
import { CustomerProfileCard } from "./CustomerProfileCard";

type EditCustomerFormProps = {
  customer: Customer;
};

export function EditCustomerForm({ customer }: EditCustomerFormProps) {
  const {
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
    isSubmitting,
    submitError,
    saveChanges,
  } = useEditCustomerForm(customer);

  return (
    <div className="flex flex-col gap-5">
      <CustomerProfileCard
        avatarUrl={avatarUrl}
        onAvatarChange={setAvatarUrl}
        name={name}
        onNameChange={setName}
        status={status}
        onStatusChange={setStatus}
        phone={phone}
        onPhoneChange={setPhone}
        address={address}
        onAddressChange={setAddress}
        note={note}
        onNoteChange={setNote}
      />

      <CustomerMealTypesCard
        customerId={String(customer.id)}
        mealTypes={mealTypes}
        onMealTypesChange={setMealTypes}
        pricingMethod={pricingMethod}
        onPricingMethodChange={setPricingMethod}
        combinedMonthlyPrice={combinedMonthlyPrice}
        onCombinedMonthlyPriceChange={setCombinedMonthlyPrice}
        suggestedPrices={suggestedPrices}
      />

      {submitError && (
        <p className="body-sm text-destructive">{submitError}</p>
      )}

      <Button
        className="h-11 w-full"
        disabled={isSubmitting}
        onClick={saveChanges}
      >
        Save Changes
      </Button>
    </div>
  );
}
