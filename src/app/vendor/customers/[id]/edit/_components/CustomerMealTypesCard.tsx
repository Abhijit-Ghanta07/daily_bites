import Link from "next/link";
import { Plus } from "lucide-react";

import { DatePicker } from "@/components/common/DatePicker";
import { MealTypePricingEditor } from "@/components/common/MealTypePricingEditor";
import { buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { getCustomerMonthlyTotal } from "@/lib/customer-pricing";
import { ROUTES } from "@/lib/routes";
import type { CustomerMealTypeSelection } from "@/types/customer";
import type { MealType } from "@/types/delivery";
import type { PricingMethod } from "@/types/subscription";

function formatCurrency(amount: number) {
  return `₹${amount.toLocaleString("en-IN")}`;
}

type CustomerMealTypesCardProps = {
  customerId: string;
  mealTypes: CustomerMealTypeSelection[];
  onMealTypesChange: (mealTypes: CustomerMealTypeSelection[]) => void;
  pricingMethod: PricingMethod;
  onPricingMethodChange: (method: PricingMethod) => void;
  combinedMonthlyPrice: number;
  onCombinedMonthlyPriceChange: (price: number) => void;
  mealStartDate: string;
  onMealStartDateChange: (value: string) => void;
  suggestedPrices?: Partial<Record<MealType, number>>;
};

export function CustomerMealTypesCard({
  customerId,
  mealTypes,
  onMealTypesChange,
  pricingMethod,
  onPricingMethodChange,
  combinedMonthlyPrice,
  onCombinedMonthlyPriceChange,
  mealStartDate,
  onMealStartDateChange,
  suggestedPrices,
}: CustomerMealTypesCardProps) {
  const total = getCustomerMonthlyTotal({
    mealTypes,
    pricingMethod,
    combinedMonthlyPrice,
  });

  return (
    <Card>
      <CardHeader>
        <CardTitle>Meal Plan</CardTitle>
        <CardAction>
          <span className="headline-sm text-on-surface">
            {formatCurrency(total)}/mo
          </span>
        </CardAction>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="meal-start-date">Meal Starting Date</Label>
          <DatePicker id="meal-start-date" value={mealStartDate} onChange={onMealStartDateChange} />
        </div>

        <MealTypePricingEditor
          mealTypes={mealTypes}
          onMealTypesChange={onMealTypesChange}
          pricingMethod={pricingMethod}
          onPricingMethodChange={onPricingMethodChange}
          combinedMonthlyPrice={combinedMonthlyPrice}
          onCombinedMonthlyPriceChange={onCombinedMonthlyPriceChange}
          suggestedPrices={suggestedPrices}
        />

        <Link
          href={`${ROUTES.VENDOR.EXTRA_MEAL_ADD}?customerId=${customerId}`}
          className={buttonVariants({ variant: "outline", size: "sm" })}
        >
          <Plus className="size-4" />
          Add Extra Meal
        </Link>
      </CardContent>
    </Card>
  );
}
