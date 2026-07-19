"use client";

import { CustomerSelect } from "@/components/common/CustomerSelect";
import { MealTypeSelector } from "@/components/common/MealTypeSelector";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAddExtraMealForm } from "../_hooks/useAddExtraMealForm";

export function ExtraMealForm() {
  const {
    customer,
    customers,
    setCustomerId,
    mealType,
    selectMealType,
    price,
    setPrice,
    isSubmitting,
    submitError,
    confirm,
  } = useAddExtraMealForm();

  return (
    <div className="flex flex-col gap-5">
      {customer ? (
        <CustomerSelect
          customer={customer}
          customers={customers}
          onChange={setCustomerId}
        />
      ) : (
        <p className="body-sm text-on-surface-variant">Loading customers...</p>
      )}

      <div>
        <h2 className="label-md mb-2 text-on-surface-variant">Meal Type</h2>
        <MealTypeSelector value={mealType} onChange={selectMealType} />
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Price</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="extra-meal-price">Meal Price</Label>
            <div className="relative">
              <span className="body-sm pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-on-surface-variant">
                ₹
              </span>
              <Input
                id="extra-meal-price"
                type="number"
                min={0}
                value={price}
                onChange={(event) => setPrice(Number(event.target.value))}
                className="pl-7"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {submitError && (
        <p className="body-sm text-destructive">{submitError}</p>
      )}

      <Button
        className="h-11 w-full"
        disabled={!customer}
        loading={isSubmitting}
        onClick={confirm}
      >
        Add Extra Meal
      </Button>
    </div>
  );
}
