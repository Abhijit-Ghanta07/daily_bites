import Link from "next/link";
import { ArrowLeft, Pencil } from "lucide-react";

import { CustomerAvatar } from "@/components/common/CustomerAvatar";
import { buttonVariants } from "@/components/ui/button";
import {
  CUSTOMER_STATUS_LABELS,
  CUSTOMER_STATUS_STYLES,
} from "@/lib/customer-display";
import { ROUTES } from "@/lib/routes";
import { cn } from "@/lib/utils";
import type { Customer } from "@/types/customer";

function formatMemberSince(value: string) {
  return new Date(value).toLocaleDateString("en-IN", { month: "long", year: "numeric" });
}

type CustomerDetailsHeaderProps = {
  customer: Customer;
  canEdit: boolean;
};

export function CustomerDetailsHeader({ customer, canEdit }: CustomerDetailsHeaderProps) {
  return (
    <div className="flex items-start gap-3">
      <Link
        href={ROUTES.VENDOR.CUSTOMERS}
        aria-label="Back to customers"
        className={cn(buttonVariants({ variant: "ghost", size: "icon" }), "mt-1 shrink-0")}
      >
        <ArrowLeft className="size-4" />
      </Link>

      <CustomerAvatar name={customer.name} size="lg" className="shrink-0" />

      <div className="min-w-0 flex-1 pt-1">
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
        <p className="body-sm text-on-surface-variant">
          Customer since {formatMemberSince(customer.createdAt)}
        </p>
      </div>

      {canEdit && (
        <Link
          href={ROUTES.VENDOR.CUSTOMER_EDIT(String(customer.id))}
          className={cn(buttonVariants({ variant: "outline", size: "sm" }), "mt-1 shrink-0")}
        >
          <Pencil className="size-4" />
          Edit
        </Link>
      )}
    </div>
  );
}
