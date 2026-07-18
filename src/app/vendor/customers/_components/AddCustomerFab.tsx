"use client";

import Link from "next/link";
import { Plus } from "lucide-react";

import { useRole } from "@/hooks/useRole";
import { ROUTES } from "@/lib/routes";

export function AddCustomerFab() {
  const role = useRole();

  // Staff have read-only access to customers — no onboarding.
  if (role === "STAFF" || role === null) return null;

  return (
    <Link
      href={ROUTES.VENDOR.CUSTOMER_ADD}
      aria-label="Add customer"
      className="fixed right-4 bottom-20 flex size-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg md:bottom-6"
    >
      <Plus className="size-6" />
    </Link>
  );
}
