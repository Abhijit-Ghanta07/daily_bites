"use client";

import { DatePicker } from "@/components/common/DatePicker";
import { MealTypePricingEditor } from "@/components/common/MealTypePricingEditor";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { useAddCustomerForm } from "../_hooks/useAddCustomerForm";
import { CustomerInfoCard } from "./CustomerInfoCard";

export function AddCustomerForm() {
  const {
    name,
    setName,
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
    submit,
  } = useAddCustomerForm();

  return (
    <div className="flex flex-col gap-5">
      <CustomerInfoCard
        name={name}
        onNameChange={setName}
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

      <Card>
        <CardHeader>
          <CardTitle>Meal Plan</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="meal-start-date">Meal Starting Date</Label>
            <DatePicker id="meal-start-date" value={mealStartDate} onChange={setMealStartDate} />
          </div>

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
        disabled={!name.trim()}
        loading={isSubmitting}
        onClick={submit}
      >
        Save Profile
      </Button>
    </div>
  );
}
