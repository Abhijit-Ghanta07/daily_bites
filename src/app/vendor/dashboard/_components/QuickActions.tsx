"use client";

import Link from "next/link";
import { Receipt, Truck, UserPlus, UtensilsCrossed } from "lucide-react";

import { useRole } from "@/hooks/useRole";
import { getCommonRoutesForRole } from "@/lib/auth/roles";
import { ROUTES } from "@/lib/routes";
import type { QuickAction } from "@/types/dashboard";

export function QuickActions() {
  const role = useRole();
  const common = getCommonRoutesForRole(role);

  // Staff get their delivery work surface; managers get the full set of
  // vendor shortcuts. Until the session hydrates, show the restrictive set.
  const actions: QuickAction[] =
    role === "ADMIN" || role === "VENDOR"
      ? [
          { label: "Add Customer", href: ROUTES.VENDOR.CUSTOMER_ADD, icon: UserPlus },
          { label: "Meal Plans", href: ROUTES.VENDOR.MEAL_PLANS, icon: UtensilsCrossed },
          { label: "Deliveries", href: ROUTES.VENDOR.DELIVERIES, icon: Truck },
          { label: "Invoices", href: ROUTES.VENDOR.INVOICES, icon: Receipt },
        ]
      : [{ label: "Deliveries", href: common.DELIVERIES, icon: Truck }];

  return (
    <div>
      <h2 className="label-md mb-2 text-on-surface-variant">
        Quick Actions
      </h2>
      <div className="grid grid-cols-2 gap-3">
        {actions.map((action) => {
          const Icon = action.icon;
          return (
            <Link
              key={action.href}
              href={action.href}
              className="flex flex-col items-center gap-2 rounded-lg border border-border bg-card p-4 text-center"
            >
              <Icon className="size-5 text-primary" />
              <span className="body-sm text-on-surface">{action.label}</span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
