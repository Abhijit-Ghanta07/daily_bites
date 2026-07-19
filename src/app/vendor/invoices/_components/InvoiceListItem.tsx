"use client";

import Link from "next/link";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { ROUTES } from "@/lib/routes";
import { cn } from "@/lib/utils";
import { ApiError } from "@/services/interceptor";
import type { Invoice } from "@/types/invoice";
import { getInvoiceDueDate, isInvoiceOverdue } from "@/types/invoice";
import { useUpdateInvoiceStatusMutation } from "../_query/invoices-query";

type DisplayStatus = "Paid" | "Unpaid" | "Overdue";

const STATUS_STYLES: Record<DisplayStatus, string> = {
  Paid: "bg-success-container text-on-success-container",
  Unpaid: "bg-muted text-on-surface-variant",
  Overdue: "bg-error-container text-on-error-container",
};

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

type InvoiceListItemProps = {
  invoice: Invoice;
};

export function InvoiceListItem({ invoice }: InvoiceListItemProps) {
  const updateStatusMutation = useUpdateInvoiceStatusMutation();
  const [error, setError] = useState<string | null>(null);

  const displayStatus: DisplayStatus = isInvoiceOverdue(invoice)
    ? "Overdue"
    : invoice.status === "PAID"
      ? "Paid"
      : "Unpaid";

  const contactLine = [invoice.customerPhone, invoice.customerEmail, invoice.customerAddress]
    .filter((field): field is string => Boolean(field))
    .join(" · ");

  async function handleStatusChange(status: "PAID" | "UNPAID") {
    setError(null);
    try {
      await updateStatusMutation.mutateAsync({ id: invoice.id, status });
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Failed to update invoice.");
    }
  }

  return (
    <div className="flex flex-col gap-2 p-4">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <Link
            href={ROUTES.VENDOR.CUSTOMER_DETAILS(String(invoice.customerId))}
            className="body-md text-on-surface hover:text-primary hover:underline"
          >
            {invoice.customerName}
          </Link>
          <p className="body-sm text-on-surface-variant">
            <Link
              href={ROUTES.VENDOR.INVOICE_DETAILS(String(invoice.id))}
              className="hover:text-primary hover:underline"
            >
              {invoice.invoiceNumber}
            </Link>
            {" "}• Due {formatDate(getInvoiceDueDate(invoice))}
          </p>
          {contactLine && (
            <p className="body-sm truncate text-on-surface-variant">{contactLine}</p>
          )}
        </div>
        <div className="flex shrink-0 flex-col items-end gap-1">
          <span className="body-md text-on-surface">
            {formatCurrency(invoice.totalAmount)}
          </span>
          <span
            className={cn(
              "label-sm rounded-full px-2.5 py-1",
              STATUS_STYLES[displayStatus]
            )}
          >
            {displayStatus}
          </span>
        </div>
      </div>

      <div className="flex justify-end gap-2">
        {invoice.status === "UNPAID" ? (
          <Button
            size="sm"
            loading={updateStatusMutation.isPending}
            onClick={() => handleStatusChange("PAID")}
          >
            Mark Paid
          </Button>
        ) : (
          <Button
            size="sm"
            variant="outline"
            loading={updateStatusMutation.isPending}
            onClick={() => handleStatusChange("UNPAID")}
          >
            Mark Unpaid
          </Button>
        )}
      </div>

      {error && <p className="body-sm text-destructive">{error}</p>}
    </div>
  );
}
