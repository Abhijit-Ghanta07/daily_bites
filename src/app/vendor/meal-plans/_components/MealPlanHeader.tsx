import Link from "next/link";
import { Plus } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { ROUTES } from "@/lib/routes";

export function MealPlanHeader() {
  return (
    <div className="flex items-start justify-between gap-3">
      <div>
        <h1 className="headline-lg-mobile text-on-surface">Meal Plans</h1>
        <p className="body-md text-on-surface-variant">
          Delivery time, menu, and subscribers by plan
        </p>
      </div>
      <Link
        href={ROUTES.VENDOR.MEAL_PLAN_ADD}
        className={buttonVariants({ size: "sm" })}
      >
        <Plus className="size-4" />
        Add
      </Link>
    </div>
  );
}
