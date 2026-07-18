import { cn } from "@/lib/utils";
import type { MealType } from "@/types/delivery";
import { formatMealType } from "@/types/delivery";

const MEAL_TYPES: MealType[] = ["BREAKFAST", "LUNCH", "DINNER"];

type MealTypeSelectorProps = {
  value: MealType;
  onChange: (value: MealType) => void;
};

export function MealTypeSelector({ value, onChange }: MealTypeSelectorProps) {
  return (
    <div className="flex gap-2">
      {MEAL_TYPES.map((type) => (
        <button
          key={type}
          type="button"
          onClick={() => onChange(type)}
          className={cn(
            "label-sm flex-1 rounded-full border px-3 py-2 transition-colors",
            value === type
              ? "border-primary bg-primary text-primary-foreground"
              : "border-border bg-card text-on-surface-variant"
          )}
        >
          {formatMealType(type)}
        </button>
      ))}
    </div>
  );
}
