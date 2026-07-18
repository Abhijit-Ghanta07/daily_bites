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
    pricingMode,
    setPricingMode,
    combinedMonthlyPrice,
    setCombinedMonthlyPrice,
    isSubmitting,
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
        customerId={customer.id}
        mealTypes={mealTypes}
        onMealTypesChange={setMealTypes}
        pricingMode={pricingMode}
        onPricingModeChange={setPricingMode}
        combinedMonthlyPrice={combinedMonthlyPrice}
        onCombinedMonthlyPriceChange={setCombinedMonthlyPrice}
      />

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
