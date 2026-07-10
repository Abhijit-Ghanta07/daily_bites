import Link from "next/link";
import { Plus } from "lucide-react";

import { ROUTES } from "@/lib/routes";

export function AddCustomerFab() {
  return (
    <Link
      href={ROUTES.CUSTOMER_ADD}
      aria-label="Add customer"
      className="fixed right-4 bottom-20 flex size-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg md:bottom-6"
    >
      <Plus className="size-6" />
    </Link>
  );
}
