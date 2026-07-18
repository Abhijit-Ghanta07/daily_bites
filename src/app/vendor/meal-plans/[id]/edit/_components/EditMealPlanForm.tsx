"use client";

import { MealPlanFields } from "@/components/common/MealPlanFields";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import type { MealPlan } from "@/types/meal-plan";
import { useEditMealPlanForm } from "../_hooks/useEditMealPlanForm";

type EditMealPlanFormProps = {
  plan: MealPlan;
};

export function EditMealPlanForm({ plan }: EditMealPlanFormProps) {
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
    isActive,
    setIsActive,
    isSubmitting,
    error,
    saveChanges,
  } = useEditMealPlanForm(plan);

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

      {plan.mealType !== null && (
        <div className="flex flex-col gap-4 rounded-lg border border-border bg-card p-4">
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="plan-base-price">Base Price (₹/month)</Label>
            <Input
              id="plan-base-price"
              type="number"
              min={0}
              value={basePrice}
              onChange={(event) => setBasePrice(Number(event.target.value))}
            />
          </div>

          <div className="flex items-center justify-between">
            <Label htmlFor="plan-active">Active</Label>
            <Switch
              id="plan-active"
              checked={isActive}
              onCheckedChange={setIsActive}
            />
          </div>
        </div>
      )}

      {error && (
        <p className="body-sm rounded-lg bg-error-container p-3 text-on-error-container">
          {error}
        </p>
      )}

      <Button
        className="h-11 w-full"
        disabled={!name.trim() || isSubmitting}
        onClick={saveChanges}
      >
        {isSubmitting ? "Saving…" : "Save Changes"}
      </Button>
    </div>
  );
}
