"use client";

import Link from "next/link";
import { useParams } from "next/navigation";

import { Skeleton } from "@/components/ui/skeleton";
import { useRole } from "@/hooks/useRole";
import { ROUTES } from "@/lib/routes";
import { ApiError } from "@/services/interceptor";
import { CustomerContactCard } from "./_components/CustomerContactCard";
import { CustomerDeliveryHistoryCard } from "./_components/CustomerDeliveryHistoryCard";
import { CustomerDetailsHeader } from "./_components/CustomerDetailsHeader";
import { CustomerInvoicesCard } from "./_components/CustomerInvoicesCard";
import { CustomerPlanCard } from "./_components/CustomerPlanCard";
import {
  useActiveSubscriptionQuery,
  useCustomerInvoicesQuery,
  useCustomerQuery,
} from "./_query/customer-details-query";

export default function CustomerDetailsPage() {
  const params = useParams<{ id: string }>();
  const customerId = Number(params.id);
  const role = useRole();
  // Subscriptions and invoices are a vendor/admin concern on the backend too
  // — staff get a read-only contact + delivery-history view instead of a 403.
  const canManage = role === "ADMIN" || role === "VENDOR";

  const { data: customer, isLoading, error } = useCustomerQuery(customerId);
  const { data: subscription, isLoading: subscriptionLoading } = useActiveSubscriptionQuery(
    customerId,
    canManage
  );
  const { data: invoices, isLoading: invoicesLoading } = useCustomerInvoicesQuery(
    customerId,
    canManage
  );

  if (isLoading) {
    return (
      <div className="flex flex-col gap-5 p-4">
        <div className="flex items-center gap-3">
          <Skeleton className="size-8 rounded-md" />
          <Skeleton className="h-6 w-40" />
        </div>
        <Skeleton className="h-32 w-full rounded-lg" />
        <Skeleton className="h-24 w-full rounded-lg" />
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
      <CustomerDetailsHeader customer={customer} canEdit={canManage} />

      <CustomerContactCard customer={customer} />

      {canManage && (
        <>
          <CustomerPlanCard subscription={subscription} loading={subscriptionLoading} />
          <CustomerInvoicesCard invoices={invoices ?? []} loading={invoicesLoading} />
        </>
      )}

      <CustomerDeliveryHistoryCard customerId={customerId} />
    </div>
  );
}
