"use client";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { cn } from "@/lib/utils";
import type { CustomerMealTypeSelection } from "@/types/customer";
import type { MealType } from "@/types/delivery";
import { formatMealType } from "@/types/delivery";
import type { PricingMethod } from "@/types/subscription";

type MealTypePricingEditorProps = {
  mealTypes: CustomerMealTypeSelection[];
  onMealTypesChange: (mealTypes: CustomerMealTypeSelection[]) => void;
  pricingMethod: PricingMethod;
  onPricingMethodChange: (mode: PricingMethod) => void;
  combinedMonthlyPrice: number;
  onCombinedMonthlyPriceChange: (price: number) => void;
  // Suggested default price per meal type (from the vendor's MealPlan.basePrice),
  // used to prefill a price when a meal is turned back on — always overridable.
  suggestedPrices?: Partial<Record<MealType, number>>;
};

export function MealTypePricingEditor({
  mealTypes,
  onMealTypesChange,
  pricingMethod,
  onPricingMethodChange,
  combinedMonthlyPrice,
  onCombinedMonthlyPriceChange,
  suggestedPrices = {},
}: MealTypePricingEditorProps) {
  function toggleMealActive(type: CustomerMealTypeSelection["type"]) {
    onMealTypesChange(
      mealTypes.map((meal) => {
        if (meal.type !== type) return meal;
        const nextActive = !meal.active;
        const nextPrice = nextActive && meal.pricePerMeal === 0 ? (suggestedPrices[meal.type] ?? 0) : meal.pricePerMeal;
        return { ...meal, active: nextActive, pricePerMeal: nextPrice };
      })
    );
  }

  function updateMealPrice(type: CustomerMealTypeSelection["type"], price: number) {
    onMealTypesChange(mealTypes.map((meal) => (meal.type === type ? { ...meal, pricePerMeal: price } : meal)));
  }

  return (
    <div className="flex flex-col gap-3">
      <div className="flex gap-2">
        <button
          type="button"
          onClick={() => onPricingMethodChange("PER_MEAL")}
          className={cn(
            "label-sm flex-1 rounded-full border px-3 py-2 transition-colors",
            pricingMethod === "PER_MEAL"
              ? "border-primary bg-primary text-primary-foreground"
              : "border-border bg-card text-on-surface-variant"
          )}
        >
          Price per meal
        </button>
        <button
          type="button"
          onClick={() => onPricingMethodChange("MONTHLY")}
          className={cn(
            "label-sm flex-1 rounded-full border px-3 py-2 transition-colors",
            pricingMethod === "MONTHLY"
              ? "border-primary bg-primary text-primary-foreground"
              : "border-border bg-card text-on-surface-variant"
          )}
        >
          One combined total
        </button>
      </div>

      <div className="flex flex-col gap-3">
        {mealTypes.map((meal) => {
          const isActive = meal.active;
          return (
            <div
              key={meal.type}
              className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-border p-3"
            >
              <div className="flex items-center gap-2">
                <span className="body-md text-on-surface">{formatMealType(meal.type)}</span>
                <span
                  className={cn(
                    "label-sm rounded-full px-2.5 py-1",
                    isActive
                      ? "bg-primary-container/15 text-primary"
                      : "bg-muted text-on-surface-variant"
                  )}
                >
                  {isActive ? "Active" : "Stopped"}
                </span>
              </div>

              <div className="flex shrink-0 items-center gap-2">
                {pricingMethod === "PER_MEAL" && isActive && (
                  <div className="relative w-32">
                    <span className="body-sm pointer-events-none absolute top-1/2 left-2.5 -translate-y-1/2 text-on-surface-variant">
                      ₹
                    </span>
                    <Input
                      type="number"
                      min={0}
                      value={meal.pricePerMeal}
                      onChange={(event) =>
                        updateMealPrice(meal.type, Number(event.target.value))
                      }
                      className="pr-12 pl-6"
                    />
                    <span className="label-sm pointer-events-none absolute top-1/2 right-2.5 -translate-y-1/2 text-on-surface-variant">
                      /meal
                    </span>
                  </div>
                )}
                <Switch
                  checked={isActive}
                  onCheckedChange={() => toggleMealActive(meal.type)}
                  aria-label={`Toggle ${formatMealType(meal.type)}`}
                />
              </div>
            </div>
          );
        })}
      </div>

      {pricingMethod === "MONTHLY" && (
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="combined-price">Combined Monthly Total</Label>
          <div className="relative">
            <span className="body-sm pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-on-surface-variant">
              ₹
            </span>
            <Input
              id="combined-price"
              type="number"
              min={0}
              value={combinedMonthlyPrice}
              onChange={(event) =>
                onCombinedMonthlyPriceChange(Number(event.target.value))
              }
              className="pl-7"
            />
          </div>
        </div>
      )}
    </div>
  );
}
