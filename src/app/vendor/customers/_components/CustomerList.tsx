"use client";

import Link from "next/link";
import { ChevronRight } from "lucide-react";

import { useRole } from "@/hooks/useRole";
import {
  CUSTOMER_STATUS_LABELS,
  CUSTOMER_STATUS_STYLES,
  getInitials,
} from "@/lib/customer-display";
import { ROUTES } from "@/lib/routes";
import { cn } from "@/lib/utils";
import type { Customer } from "@/types/customer";

type CustomerListProps = {
  customers: Customer[];
};

export function CustomerList({ customers }: CustomerListProps) {
  const role = useRole();
  // Staff get a read-only list — rows don't link to the edit page.
  const canEdit = role === "ADMIN" || role === "VENDOR";

  if (customers.length === 0) {
    return (
      <p className="body-sm rounded-lg border border-border bg-card p-4 text-center text-on-surface-variant">
        No customers found.
      </p>
    );
  }

  return (
    <div className="rounded-lg border border-border bg-card">
      {customers.map((customer, index) => {
        // The list endpoint returns bare Customer records (no subscription
        // relation), so the secondary line falls back to contact info rather
        // than meal-plan/pricing details.
        const subtitle =
          customer.phone ?? customer.email ?? customer.address ?? "No contact info";

        const rowContent = (
          <>
            <div className="label-md flex size-10 shrink-0 items-center justify-center rounded-full bg-secondary-container text-on-secondary-container">
              {getInitials(customer.name)}
            </div>
            <div className="min-w-0 flex-1">
              <p className="body-md text-on-surface">{customer.name}</p>
              <p className="body-sm truncate text-on-surface-variant">
                {subtitle}
              </p>
            </div>
            <span
              className={cn(
                "label-sm shrink-0 rounded-full px-2.5 py-1",
                CUSTOMER_STATUS_STYLES[customer.status]
              )}
            >
              {CUSTOMER_STATUS_LABELS[customer.status]}
            </span>
            {canEdit && (
              <ChevronRight className="size-4 shrink-0 text-muted-foreground" />
            )}
          </>
        );

        const rowClasses = cn(
          "flex items-center gap-3 p-4",
          canEdit && "hover:bg-muted",
          index < customers.length - 1 && "border-b border-border"
        );

        return canEdit ? (
          <Link
            key={customer.id}
            href={ROUTES.VENDOR.CUSTOMER_EDIT(String(customer.id))}
            className={rowClasses}
          >
            {rowContent}
          </Link>
        ) : (
          <div key={customer.id} className={rowClasses}>
            {rowContent}
          </div>
        );
      })}
    </div>
  );
}
