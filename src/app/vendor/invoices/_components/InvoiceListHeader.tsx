import Link from "next/link";
import { Plus } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { ROUTES } from "@/lib/routes";

export function InvoiceListHeader() {
  return (
    <div className="flex items-center justify-between">
      <h2 className="label-md text-on-surface-variant">Invoices</h2>
      <Link
        href={ROUTES.VENDOR.INVOICE_ADD}
        className={buttonVariants({ size: "sm" })}
      >
        <Plus className="size-4" />
        Generate Invoice
      </Link>
    </div>
  );
}
