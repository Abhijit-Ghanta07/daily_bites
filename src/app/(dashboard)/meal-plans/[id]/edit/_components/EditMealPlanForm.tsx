"use client";

import { MealPlanFields } from "@/components/common/MealPlanFields";
import { Button } from "@/components/ui/button";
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
    isSubmitting,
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

      <Button
        className="h-11 w-full"
        disabled={!name.trim() || isSubmitting}
        onClick={saveChanges}
      >
        Save Changes
      </Button>
    </div>
  );
}
