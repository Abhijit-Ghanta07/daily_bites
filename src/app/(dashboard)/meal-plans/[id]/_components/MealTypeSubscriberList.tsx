import Link from "next/link";

import { CUSTOMER_STATUS_STYLES, getInitials } from "@/lib/customer-display";
import { getMealContribution } from "@/lib/customer-pricing";
import { ROUTES } from "@/lib/routes";
import { cn } from "@/lib/utils";
import type { Customer } from "@/types/customer";
import type { MealType } from "@/types/delivery";

function formatCurrency(amount: number) {
  return `₹${amount.toLocaleString("en-IN")}`;
}

type MealTypeSubscriberListProps = {
  subscribers: Customer[];
  mealType: MealType;
};

export function MealTypeSubscriberList({
  subscribers,
  mealType,
}: MealTypeSubscriberListProps) {
  return (
    <div>
      <h2 className="label-md mb-2 text-on-surface-variant">Subscribers</h2>

      {subscribers.length === 0 ? (
        <p className="body-sm rounded-lg border border-border bg-card p-4 text-center text-on-surface-variant">
          No customers have {mealType.toLowerCase()} active right now.
        </p>
      ) : (
        <div className="rounded-lg border border-border bg-card">
          {subscribers.map((customer, index) => (
            <Link
              key={customer.id}
              href={ROUTES.CUSTOMER_EDIT(customer.id)}
              className={cn(
                "flex items-center gap-3 p-4 hover:bg-muted",
                index < subscribers.length - 1 && "border-b border-border"
              )}
            >
              <div className="label-md flex size-10 shrink-0 items-center justify-center rounded-full bg-secondary-container text-on-secondary-container">
                {getInitials(customer.name)}
              </div>
              <div className="min-w-0 flex-1">
                <p className="body-md text-on-surface">{customer.name}</p>
                <p className="body-sm truncate text-on-surface-variant">
                  {formatCurrency(getMealContribution(customer, mealType))}/mo
                </p>
              </div>
              <span
                className={cn(
                  "label-sm shrink-0 rounded-full px-2.5 py-1",
                  CUSTOMER_STATUS_STYLES[customer.status]
                )}
              >
                {customer.status}
              </span>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
