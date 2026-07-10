import { cn } from "@/lib/utils";
import type { MealType } from "@/types/delivery";

type MealTypeSelectorProps = {
  mealTypes: MealType[];
  value: MealType;
  onChange: (value: MealType) => void;
};

export function MealTypeSelector({
  mealTypes,
  value,
  onChange,
}: MealTypeSelectorProps) {
  return (
    <div>
      <h2 className="label-md mb-2 text-on-surface-variant">Meal Type</h2>
      <div className="flex gap-2">
        {mealTypes.map((type) => (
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
            {type}
          </button>
        ))}
      </div>
    </div>
  );
}
