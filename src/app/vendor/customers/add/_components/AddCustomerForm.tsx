"use client";

import { MealTypePricingEditor } from "@/components/common/MealTypePricingEditor";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useAddCustomerForm } from "../_hooks/useAddCustomerForm";
import { CustomerInfoCard } from "./CustomerInfoCard";

export function AddCustomerForm() {
  const {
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
    pricingMethod,
    setPricingMethod,
    combinedMonthlyPrice,
    setCombinedMonthlyPrice,
    suggestedPrices,
    isSubmitting,
    submitError,
    submit,
  } = useAddCustomerForm();

  return (
    <div className="flex flex-col gap-5">
      <CustomerInfoCard
        avatarUrl={avatarUrl}
        onAvatarChange={setAvatarUrl}
        name={name}
        onNameChange={setName}
        phone={phone}
        onPhoneChange={setPhone}
        address={address}
        onAddressChange={setAddress}
        note={note}
        onNoteChange={setNote}
      />

      <Card>
        <CardHeader>
          <CardTitle>Meal Plan</CardTitle>
        </CardHeader>
        <CardContent>
          <MealTypePricingEditor
            mealTypes={mealTypes}
            onMealTypesChange={setMealTypes}
            pricingMethod={pricingMethod}
            onPricingMethodChange={setPricingMethod}
            combinedMonthlyPrice={combinedMonthlyPrice}
            onCombinedMonthlyPriceChange={setCombinedMonthlyPrice}
            suggestedPrices={suggestedPrices}
          />
        </CardContent>
      </Card>

      {submitError && (
        <p className="body-sm text-destructive">{submitError}</p>
      )}

      <Button
        className="h-11 w-full"
        disabled={!name.trim() || isSubmitting}
        onClick={submit}
      >
        Save Profile
      </Button>
    </div>
  );
}
