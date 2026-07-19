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
    name,
    setName,
    status,
    setStatus,
    phone,
    setPhone,
    whatsappSameAsPhone,
    setWhatsappSameAsPhone,
    whatsappNumber,
    setWhatsappNumber,
    email,
    setEmail,
    address,
    setAddress,
    note,
    setNote,
    dietPreference,
    setDietPreference,
    advanceAmount,
    setAdvanceAmount,
    mealTypes,
    setMealTypes,
    pricingMethod,
    setPricingMethod,
    combinedMonthlyPrice,
    setCombinedMonthlyPrice,
    mealStartDate,
    setMealStartDate,
    suggestedPrices,
    isSubmitting,
    submitError,
    saveChanges,
  } = useEditCustomerForm(customer);

  return (
    <div className="flex flex-col gap-5">
      <CustomerProfileCard
        name={name}
        onNameChange={setName}
        status={status}
        onStatusChange={setStatus}
        phone={phone}
        onPhoneChange={setPhone}
        whatsappSameAsPhone={whatsappSameAsPhone}
        onWhatsappSameAsPhoneChange={setWhatsappSameAsPhone}
        whatsappNumber={whatsappNumber}
        onWhatsappNumberChange={setWhatsappNumber}
        email={email}
        onEmailChange={setEmail}
        address={address}
        onAddressChange={setAddress}
        dietPreference={dietPreference}
        onDietPreferenceChange={setDietPreference}
        advanceAmount={advanceAmount}
        onAdvanceAmountChange={setAdvanceAmount}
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
        mealStartDate={mealStartDate}
        onMealStartDateChange={setMealStartDate}
        suggestedPrices={suggestedPrices}
      />

      {submitError && (
        <p className="body-sm text-destructive">{submitError}</p>
      )}

      <Button
        className="h-11 w-full"
        loading={isSubmitting}
        onClick={saveChanges}
      >
        Save Changes
      </Button>
    </div>
  );
}
