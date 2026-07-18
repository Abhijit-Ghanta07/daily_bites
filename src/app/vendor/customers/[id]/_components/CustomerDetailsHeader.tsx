import Link from "next/link";
import { ArrowLeft, Pencil } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import {
  CUSTOMER_STATUS_LABELS,
  CUSTOMER_STATUS_STYLES,
} from "@/lib/customer-display";
import { ROUTES } from "@/lib/routes";
import { cn } from "@/lib/utils";
import type { Customer } from "@/types/customer";

type CustomerDetailsHeaderProps = {
  customer: Customer;
  canEdit: boolean;
};

export function CustomerDetailsHeader({ customer, canEdit }: CustomerDetailsHeaderProps) {
  return (
    <div className="flex items-center gap-3">
      <Link
        href={ROUTES.VENDOR.CUSTOMERS}
        aria-label="Back to customers"
        className={buttonVariants({ variant: "ghost", size: "icon" })}
      >
        <ArrowLeft className="size-4" />
      </Link>

      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <h1 className="headline-lg-mobile truncate text-on-surface">{customer.name}</h1>
          <span
            className={cn(
              "label-sm shrink-0 rounded-full px-2.5 py-1",
              CUSTOMER_STATUS_STYLES[customer.status]
            )}
          >
            {CUSTOMER_STATUS_LABELS[customer.status]}
          </span>
        </div>
      </div>

      {canEdit && (
        <Link
          href={ROUTES.VENDOR.CUSTOMER_EDIT(String(customer.id))}
          className={cn(buttonVariants({ variant: "outline", size: "sm" }), "shrink-0")}
        >
          <Pencil className="size-4" />
          Edit
        </Link>
      )}
    </div>
  );
}
