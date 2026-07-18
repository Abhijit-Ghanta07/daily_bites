import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
import { ROUTES } from "@/lib/routes";
import type { MealPlan } from "@/types/meal-plan";

function formatTime(time: string) {
  const [hours, minutes] = time.split(":").map(Number);
  const date = new Date(2000, 0, 1, hours, minutes);
  return date.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });
}

type MealPlanDetailsHeaderProps = {
  plan: MealPlan;
};

export function MealPlanDetailsHeader({ plan }: MealPlanDetailsHeaderProps) {
  return (
    <div className="flex items-start justify-between gap-3">
      <div>
        <h1 className="headline-lg-mobile text-on-surface">{plan.name}</h1>
        <p className="body-md text-on-surface-variant">
          Delivered at {formatTime(plan.time)}
        </p>
      </div>
      <Link
        href={ROUTES.MEAL_PLAN_EDIT(plan.id)}
        className={buttonVariants({ variant: "outline", size: "sm" })}
      >
        Edit
      </Link>
    </div>
  );
}
