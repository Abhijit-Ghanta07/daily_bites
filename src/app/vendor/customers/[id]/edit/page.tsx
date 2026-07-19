"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft } from "lucide-react";

import { Skeleton } from "@/components/ui/skeleton";
import { buttonVariants } from "@/components/ui/button";
import { ROUTES } from "@/lib/routes";
import { ApiError } from "@/services/interceptor";
import { EditCustomerForm } from "./_components/EditCustomerForm";
import { useCustomerQuery } from "./_query/edit-customer-query";

export default function EditCustomerPage() {
  const params = useParams<{ id: string }>();
  const customerId = Number(params.id);

  const { data: customer, isLoading, error } = useCustomerQuery(customerId);

  if (isLoading) {
    return (
      <div className="flex flex-col gap-5 p-4">
        <div className="flex items-center gap-3">
          <Skeleton className="size-8 rounded-md" />
          <Skeleton className="h-6 w-32" />
        </div>
        <Skeleton className="h-72 w-full rounded-lg" />
        <Skeleton className="h-40 w-full rounded-lg" />
      </div>
    );
  }

  // This is client-side data arriving after mount (not a render-time 404),
  // so it's handled with plain inline UI rather than Next's notFound().
  if (error instanceof ApiError && error.statusCode === 404) {
    return (
      <div className="flex flex-col gap-5 p-4">
        <p className="body-sm text-on-surface-variant">
          Customer not found.{" "}
          <Link href={ROUTES.VENDOR.CUSTOMERS} className="text-primary underline">
            Back to customers
          </Link>
        </p>
      </div>
    );
  }

  if (error || !customer) {
    return (
      <div className="flex flex-col gap-5 p-4">
        <p className="body-sm text-destructive">
          Failed to load customer{error ? `: ${error.message}` : "."}
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-5 p-4">
      <div className="flex items-center gap-3">
        <Link
          href={ROUTES.VENDOR.CUSTOMER_DETAILS(String(customer.id))}
          aria-label="Back to customer details"
          className={buttonVariants({ variant: "ghost", size: "icon" })}
        >
          <ArrowLeft className="size-4" />
        </Link>
        <h1 className="headline-lg-mobile text-on-surface">Edit Customer</h1>
      </div>

      <EditCustomerForm customer={customer} />
    </div>
  );
}
