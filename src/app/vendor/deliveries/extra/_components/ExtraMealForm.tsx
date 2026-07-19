"use client";

import { CustomerCombobox } from "@/components/common/CustomerCombobox";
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
import { Textarea } from "@/components/ui/textarea";
import { useAddExtraMealForm } from "../_hooks/useAddExtraMealForm";

function formatCurrency(amount: number) {
  return `₹${amount.toLocaleString("en-IN")}`;
}

export function ExtraMealForm() {
  const {
    customers,
    customersLoading,
    customerId,
    setCustomerId,
    mealType,
    selectMealType,
    quantity,
    setQuantity,
    price,
    setPrice,
    notes,
    setNotes,
    total,
    isSubmitting,
    submitError,
    confirm,
  } = useAddExtraMealForm();

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="extra-meal-customer">Customer</Label>
        <CustomerCombobox
          id="extra-meal-customer"
          customers={customers}
          value={customerId}
          onChange={setCustomerId}
          loading={customersLoading}
          placeholder="Search for a customer"
        />
      </div>

      <div>
        <h2 className="label-md mb-2 text-on-surface-variant">Meal Type</h2>
        <MealTypeSelector value={mealType} onChange={selectMealType} />
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Pricing</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <div className="grid grid-cols-2 gap-3">
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="extra-meal-quantity">Quantity</Label>
              <Input
                id="extra-meal-quantity"
                type="number"
                min={1}
                value={quantity}
                onChange={(event) => setQuantity(Math.max(1, Number(event.target.value)))}
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="extra-meal-price">Per Meal Cost</Label>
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
          </div>

          <div className="flex items-center justify-between border-t border-border pt-3">
            <p className="label-md text-on-surface-variant">Total</p>
            <p className="headline-sm text-on-surface">{formatCurrency(total)}</p>
          </div>
        </CardContent>
      </Card>

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="extra-meal-notes">Note</Label>
        <Textarea
          id="extra-meal-notes"
          placeholder="Reminder or note about this extra meal…"
          value={notes}
          onChange={(event) => setNotes(event.target.value)}
        />
      </div>

      {submitError && (
        <p className="body-sm text-destructive">{submitError}</p>
      )}

      <Button
        className="h-11 w-full"
        disabled={!customerId}
        loading={isSubmitting}
        onClick={confirm}
      >
        Add Extra Meal
      </Button>
    </div>
  );
}
