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

      <p className="body-sm text-on-surface-variant">
        This creates a custom, informational plan. The Breakfast, Lunch, and
        Dinner plans already exist and are edited from their own detail page.
      </p>

      {error && (
        <p className="body-sm rounded-lg bg-error-container p-3 text-on-error-container">
          {error}
        </p>
      )}

      <Button
        className="h-11 w-full"
        disabled={!name.trim() || isSubmitting}
        onClick={submit}
      >
        {isSubmitting ? "Saving…" : "Save Meal Plan"}
      </Button>
    </div>
  );
}
