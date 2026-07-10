"use client";

import { useAddExtraDelivery } from "../_hooks/useAddExtraDelivery";
import { DeliveryDateField } from "./DeliveryDateField";
import { ExtraDeliveryHeader } from "./ExtraDeliveryHeader";
import { ExtraDeliverySummaryCard } from "./ExtraDeliverySummaryCard";
import { MealTypeSelector } from "./MealTypeSelector";

type AddExtraDeliveryFormProps = {
  customerId: string;
  customerName: string;
  initialMealType?: string;
};

export function AddExtraDeliveryForm({
  customerId,
  customerName,
  initialMealType,
}: AddExtraDeliveryFormProps) {
  const {
    mealType,
    setMealType,
    date,
    setDate,
    isSubmitting,
    confirm,
    mealTypes,
  } = useAddExtraDelivery(customerId, initialMealType);

  return (
    <>
      <ExtraDeliveryHeader customerName={customerName} />
      <MealTypeSelector
        mealTypes={mealTypes}
        value={mealType}
        onChange={setMealType}
      />
      <DeliveryDateField value={date} onChange={setDate} />
      <ExtraDeliverySummaryCard
        customerName={customerName}
        mealType={mealType}
        date={date}
        isSubmitting={isSubmitting}
        onConfirm={confirm}
      />
    </>
  );
}
