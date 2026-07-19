"use client";

import Link from "next/link";
import { useParams } from "next/navigation";

import { Skeleton } from "@/components/ui/skeleton";
import { ROUTES } from "@/lib/routes";
import { ApiError } from "@/services/interceptor";
import { InvoiceBillingInfoCard } from "./_components/InvoiceBillingInfoCard";
import { InvoiceDetailsActions } from "./_components/InvoiceDetailsActions";
import { InvoiceDetailsHeader } from "./_components/InvoiceDetailsHeader";
import { InvoiceLineItemsCard } from "./_components/InvoiceLineItemsCard";
import { useInvoiceDetailQuery } from "./_query/invoice-details-query";

export default function InvoiceDetailsPage() {
  const params = useParams<{ id: string }>();
  const invoiceId = Number(params.id);

  const { data: invoice, isLoading, error } = useInvoiceDetailQuery(invoiceId);

  if (isLoading) {
    return (
      <div className="flex flex-col gap-5 p-4">
        <div className="flex items-center gap-3">
          <Skeleton className="size-8 rounded-md" />
          <Skeleton className="h-6 w-32" />
        </div>
        <Skeleton className="h-28 w-full rounded-lg" />
        <Skeleton className="h-56 w-full rounded-lg" />
      </div>
    );
  }

  // Client-side data arriving after mount (not a render-time 404), so it's
  // handled with plain inline UI rather than Next's notFound().
  if (error instanceof ApiError && error.statusCode === 404) {
    return (
      <div className="flex flex-col gap-5 p-4">
        <p className="body-sm text-on-surface-variant">
          Invoice not found.{" "}
          <Link href={ROUTES.VENDOR.INVOICES} className="text-primary underline">
            Back to invoices
          </Link>
        </p>
      </div>
    );
  }

  if (error || !invoice) {
    return (
      <div className="flex flex-col gap-5 p-4">
        <p className="body-sm text-destructive">
          Failed to load invoice{error ? `: ${error.message}` : "."}
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-5 p-4">
      <InvoiceDetailsHeader invoice={invoice} />
      <InvoiceBillingInfoCard invoice={invoice} />
      <InvoiceLineItemsCard invoice={invoice} />
      <InvoiceDetailsActions invoice={invoice} />
    </div>
  );
}
