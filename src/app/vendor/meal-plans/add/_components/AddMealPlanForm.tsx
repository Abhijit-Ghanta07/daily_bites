"use client";

import { MealPlanFields } from "@/components/common/MealPlanFields";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAddMealPlanForm } from "../_hooks/useAddMealPlanForm";

export function AddMealPlanForm() {
  const {
    name,
    setName,
    time,
    setTime,
    note,
    setNote,
    menuItems,
    setMenuItems,
    basePrice,
    setBasePrice,
    isSubmitting,
    error,
    submit,
  } = useAddMealPlanForm();

  return (
    <div className="flex flex-col gap-5">
      <MealPlanFields
        name={name}
        onNameChange={setName}
        time={time}
        onTimeChange={setTime}
        note={note}
        onNoteChange={setNote}
        menuItems={menuItems}
        onMenuItemsChange={setMenuItems}
      />

      <div className="flex flex-col gap-4 rounded-lg border border-border bg-card p-4">
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="plan-base-price">Base Price (₹ per meal)</Label>
          <Input
            id="plan-base-price"
            type="number"
            min={0}
            value={basePrice}
            onChange={(event) => setBasePrice(Number(event.target.value))}
          />
        </div>
      </div>

      <p className="body-sm text-on-surface-variant">
        This creates a custom plan. The Breakfast, Lunch, and Dinner plans
        already exist and are edited from their own detail page.
      </p>

      {error && (
        <p className="body-sm rounded-lg bg-error-container p-3 text-on-error-container">
          {error}
        </p>
      )}

      <Button
        className="h-11 w-full"
        disabled={!name.trim()}
        loading={isSubmitting}
        onClick={submit}
      >
        Save Meal Plan
      </Button>
    </div>
  );
}
