"use client";

import { buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { MEAL_TYPE_BASE_PRICES } from "@/lib/mock-data/meal-type-prices";
import { cn } from "@/lib/utils";
import type {
  CustomerMealType,
  CustomerPricingMode,
} from "@/types/customer";

type MealTypePricingEditorProps = {
  mealTypes: CustomerMealType[];
  onMealTypesChange: (mealTypes: CustomerMealType[]) => void;
  pricingMode: CustomerPricingMode;
  onPricingModeChange: (mode: CustomerPricingMode) => void;
  combinedMonthlyPrice: number;
  onCombinedMonthlyPriceChange: (price: number) => void;
};

export function MealTypePricingEditor({
  mealTypes,
  onMealTypesChange,
  pricingMode,
  onPricingModeChange,
  combinedMonthlyPrice,
  onCombinedMonthlyPriceChange,
}: MealTypePricingEditorProps) {
  function toggleMealStatus(type: CustomerMealType["type"]) {
    onMealTypesChange(
      mealTypes.map((meal) => {
        if (meal.type !== type) return meal;
        const nextStatus = meal.status === "Active" ? "Stopped" : "Active";
        const nextPrice =
          nextStatus === "Active" && meal.monthlyPrice === 0
            ? MEAL_TYPE_BASE_PRICES[meal.type]
            : meal.monthlyPrice;
        return { ...meal, status: nextStatus, monthlyPrice: nextPrice };
      })
    );
  }

  function updateMealPrice(type: CustomerMealType["type"], price: number) {
    onMealTypesChange(
      mealTypes.map((meal) =>
        meal.type === type ? { ...meal, monthlyPrice: price } : meal
      )
    );
  }

  return (
    <div className="flex flex-col gap-3">
      <div className="flex gap-2">
        <button
          type="button"
          onClick={() => onPricingModeChange("individual")}
          className={cn(
            "label-sm flex-1 rounded-full border px-3 py-2 transition-colors",
            pricingMode === "individual"
              ? "border-primary bg-primary text-primary-foreground"
              : "border-border bg-card text-on-surface-variant"
          )}
        >
          Price per meal
        </button>
        <button
          type="button"
          onClick={() => onPricingModeChange("combined")}
          className={cn(
            "label-sm flex-1 rounded-full border px-3 py-2 transition-colors",
            pricingMode === "combined"
              ? "border-primary bg-primary text-primary-foreground"
              : "border-border bg-card text-on-surface-variant"
          )}
        >
          One combined total
        </button>
      </div>

      <div className="flex flex-col gap-3">
        {mealTypes.map((meal) => {
          const isActive = meal.status === "Active";
          return (
            <div
              key={meal.type}
              className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-border p-3"
            >
              <div className="flex items-center gap-2">
                <span className="body-md text-on-surface">{meal.type}</span>
                <span
                  className={cn(
                    "label-sm rounded-full px-2.5 py-1",
                    isActive
                      ? "bg-primary-container/15 text-primary"
                      : "bg-muted text-on-surface-variant"
                  )}
                >
                  {meal.status}
                </span>
              </div>

              <div className="flex shrink-0 items-center gap-2">
                {pricingMode === "individual" && isActive && (
                  <div className="relative w-28">
                    <span className="body-sm pointer-events-none absolute top-1/2 left-2.5 -translate-y-1/2 text-on-surface-variant">
                      ₹
                    </span>
                    <Input
                      type="number"
                      min={0}
                      value={meal.monthlyPrice}
                      onChange={(event) =>
                        updateMealPrice(meal.type, Number(event.target.value))
                      }
                      className="pl-6"
                    />
                  </div>
                )}
                <button
                  type="button"
                  onClick={() => toggleMealStatus(meal.type)}
                  className={buttonVariants({ variant: "outline", size: "sm" })}
                >
                  {isActive ? "Stop" : "Resume"}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {pricingMode === "combined" && (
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
