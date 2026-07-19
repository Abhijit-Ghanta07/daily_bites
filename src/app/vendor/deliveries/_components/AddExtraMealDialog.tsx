"use client";

import { useState } from "react";
import { Plus } from "lucide-react";

import { CustomerCombobox } from "@/components/common/CustomerCombobox";
import { DatePicker } from "@/components/common/DatePicker";
import { MealTypeSelect } from "@/components/common/MealTypeSelect";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import type { MealType } from "@/types/delivery";
import type { MealPlan } from "@/types/meal-plan";
import {
  useCreateExtraMealMutation,
  useCustomersQuery,
  useMealPlansQuery,
} from "../_query/deliveries-query";

function getTodayDate() {
  return new Date().toISOString().slice(0, 10);
}

function findBasePrice(mealPlans: MealPlan[] | undefined, mealType: MealType) {
  const match = mealPlans?.find((plan) => plan.mealType === mealType && plan.basePrice != null);
  return match?.basePrice ?? 0;
}

type PriceMode = "PER_MEAL" | "TOTAL";

export function AddExtraMealDialog() {
  const [open, setOpen] = useState(false);

  const { data: customers, isLoading: customersLoading } = useCustomersQuery();
  const { data: mealPlans } = useMealPlansQuery();
  const createExtraMealMutation = useCreateExtraMealMutation();

  const [customerId, setCustomerId] = useState<number | "">("");
  const [date, setDate] = useState(getTodayDate);
  const [mealType, setMealType] = useState<MealType>("BREAKFAST");
  const [quantity, setQuantity] = useState("1");
  const [price, setPrice] = useState("");
  const [priceMode, setPriceMode] = useState<PriceMode>("PER_MEAL");
  const [submitError, setSubmitError] = useState<string | null>(null);

  function selectMealType(type: MealType) {
    setMealType(type);
    // Only suggest a price if the vendor hasn't already typed one in.
    if (!price) setPrice(String(findBasePrice(mealPlans, type)));
  }

  const parsedQuantity = Math.max(1, Number(quantity) || 1);
  const parsedPrice = Number(price);
  const unitPrice = priceMode === "TOTAL" ? parsedPrice / parsedQuantity : parsedPrice;
  const total = unitPrice * parsedQuantity;

  const canSubmit =
    !!customerId && !!date && Number.isFinite(parsedPrice) && parsedPrice > 0 && parsedQuantity > 0;

  function resetForm() {
    setCustomerId("");
    setDate(getTodayDate());
    setMealType("BREAKFAST");
    setQuantity("1");
    setPrice("");
    setPriceMode("PER_MEAL");
    setSubmitError(null);
  }

  async function handleSubmit() {
    if (!customerId || !canSubmit) return;

    setSubmitError(null);
    const results = await Promise.allSettled(
      Array.from({ length: parsedQuantity }, () =>
        createExtraMealMutation.mutateAsync({
          customerId,
          mealType,
          date,
          price: unitPrice,
        })
      )
    );

    const failedCount = results.filter((result) => result.status === "rejected").length;
    if (failedCount > 0) {
      setSubmitError(`Failed to add ${failedCount} of ${parsedQuantity} extra meal(s).`);
      return;
    }

    resetForm();
    setOpen(false);
  }

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        setOpen(next);
        if (!next) resetForm();
      }}
    >
      <DialogTrigger render={<Button size="sm" />}>
        <Plus className="size-4" />
        Add Extra Meal
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Add Extra Meal</DialogTitle>
        </DialogHeader>

        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="extra-meal-customer">Customer</Label>
            <CustomerCombobox
              id="extra-meal-customer"
              customers={customers ?? []}
              value={customerId}
              onChange={setCustomerId}
              loading={customersLoading}
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="extra-meal-date">Date</Label>
              <DatePicker id="extra-meal-date" value={date} onChange={setDate} />
            </div>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="extra-meal-type">Meal Type</Label>
              <MealTypeSelect id="extra-meal-type" value={mealType} onChange={selectMealType} />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="extra-meal-quantity">Quantity</Label>
              <Input
                id="extra-meal-quantity"
                type="number"
                min={1}
                value={quantity}
                onChange={(event) => setQuantity(event.target.value)}
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="extra-meal-price">
                Price ({priceMode === "PER_MEAL" ? "per meal" : "total"})
              </Label>
              <div className="relative">
                <span className="body-sm pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-on-surface-variant">
                  ₹
                </span>
                <Input
                  id="extra-meal-price"
                  type="number"
                  min={0}
                  placeholder="0"
                  value={price}
                  onChange={(event) => setPrice(event.target.value)}
                  className="pl-7"
                />
              </div>
            </div>
          </div>

          <div className="flex rounded-lg border border-border p-1">
            {(["PER_MEAL", "TOTAL"] as PriceMode[]).map((mode) => (
              <button
                key={mode}
                type="button"
                onClick={() => setPriceMode(mode)}
                className={cn(
                  "label-sm flex-1 rounded-md px-3 py-1.5 transition-colors",
                  priceMode === mode
                    ? "bg-primary text-primary-foreground"
                    : "text-on-surface-variant"
                )}
              >
                {mode === "PER_MEAL" ? "Price is per meal" : "Price is total"}
              </button>
            ))}
          </div>

          {parsedQuantity > 1 && Number.isFinite(parsedPrice) && parsedPrice > 0 && (
            <p className="body-sm text-on-surface-variant">
              {parsedQuantity} × ₹{unitPrice.toLocaleString("en-IN")} = ₹{total.toLocaleString("en-IN")} total
            </p>
          )}

          {submitError && <p className="body-sm text-destructive">{submitError}</p>}
        </div>

        <DialogFooter>
          <Button
            className="w-full"
            disabled={!canSubmit || createExtraMealMutation.isPending}
            loading={createExtraMealMutation.isPending}
            onClick={handleSubmit}
          >
            Add Extra Meal
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
