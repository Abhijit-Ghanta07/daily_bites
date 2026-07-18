"use client";

import { MealPlanFields } from "@/components/common/MealPlanFields";
import { Button } from "@/components/ui/button";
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
    isSubmitting,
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

      <Button
        className="h-11 w-full"
        disabled={!name.trim() || isSubmitting}
        onClick={submit}
      >
        Save Meal Plan
      </Button>
    </div>
  );
}
