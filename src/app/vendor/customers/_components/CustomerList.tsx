"use client";

import Link from "next/link";
import { ChevronRight } from "lucide-react";

import {
  CUSTOMER_STATUS_LABELS,
  CUSTOMER_STATUS_STYLES,
  DIET_PREFERENCE_LABELS,
  DIET_PREFERENCE_STYLES,
  getInitials,
} from "@/lib/customer-display";
import { ROUTES } from "@/lib/routes";
import { cn } from "@/lib/utils";
import type { Customer } from "@/types/customer";

function formatCurrency(amount: number) {
  return `₹${amount.toLocaleString("en-IN")}`;
}

function formatDate(value: string) {
  return new Date(value).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

type CustomerListProps = {
  customers: Customer[];
};

export function CustomerList({ customers }: CustomerListProps) {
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
        // WhatsApp only gets its own segment when it differs from phone —
        // otherwise it's the same number twice.
        const contact = [
          customer.phone,
          customer.whatsappNumber && customer.whatsappNumber !== customer.phone
            ? `WA: ${customer.whatsappNumber}`
            : null,
          customer.email,
          customer.address,
        ]
          .filter((field): field is string => Boolean(field))
          .join(" · ");

        return (
          <Link
            key={customer.id}
            href={ROUTES.VENDOR.CUSTOMER_DETAILS(String(customer.id))}
            className={cn(
              "flex items-start gap-3 p-4 hover:bg-muted",
              index < customers.length - 1 && "border-b border-border"
            )}
          >
            <div className="label-md flex size-10 shrink-0 items-center justify-center rounded-full bg-secondary-container text-on-secondary-container">
              {getInitials(customer.name)}
            </div>

            <div className="flex min-w-0 flex-1 flex-col gap-1">
              <div className="flex items-center justify-between gap-2">
                <p className="body-md truncate text-on-surface">{customer.name}</p>
                <span
                  className={cn(
                    "label-sm shrink-0 rounded-full px-2.5 py-1",
                    CUSTOMER_STATUS_STYLES[customer.status]
                  )}
                >
                  {CUSTOMER_STATUS_LABELS[customer.status]}
                </span>
              </div>

              <p className="body-sm truncate text-on-surface-variant">
                {contact || "No contact info"}
              </p>

              {customer.note && (
                <p className="body-sm truncate text-on-surface-variant italic">
                  Note: {customer.note}
                </p>
              )}

              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={cn(
                      "label-sm rounded-full px-2 py-0.5",
                      DIET_PREFERENCE_STYLES[customer.dietPreference]
                    )}
                  >
                    {DIET_PREFERENCE_LABELS[customer.dietPreference]}
                  </span>
                  {customer.advanceAmount != null && customer.advanceAmount > 0 && (
                    <span className="label-sm text-on-surface-variant">
                      Advance: {formatCurrency(customer.advanceAmount)}
                    </span>
                  )}
                </div>
                <span className="label-sm shrink-0 text-on-surface-variant">
                  Since {formatDate(customer.createdAt)}
                </span>
              </div>
            </div>

            <ChevronRight className="mt-1 size-4 shrink-0 text-muted-foreground" />
          </Link>
        );
      })}
    </div>
  );
}
