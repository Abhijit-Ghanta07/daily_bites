"use client";

import Link from "next/link";
import { useState } from "react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ROUTES } from "@/lib/routes";
import { cn } from "@/lib/utils";
import { ApiError } from "@/services/interceptor";
import type { Invoice, InvoiceStatus } from "@/types/invoice";
import { formatInvoiceStatus, getInvoiceDueDate } from "@/types/invoice";
import { useUpdateInvoiceStatusMutation } from "../_query/invoices-query";

const STATUS_STYLES: Record<InvoiceStatus, string> = {
  GENERATED: "bg-primary-container/15 text-primary",
  UNPAID: "bg-muted text-on-surface-variant",
  OVERDUE: "bg-error-container text-on-error-container",
  PAID: "bg-success-container text-on-success-container",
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
            {invoice.isManual && (
              <>
                {" "}
                <Badge variant="outline">Manual</Badge>
              </>
            )}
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
              STATUS_STYLES[invoice.status]
            )}
          >
            {formatInvoiceStatus(invoice.status)}
          </span>
        </div>
      </div>

      <div className="flex justify-end gap-2">
        {invoice.status === "PAID" ? (
          <Button
            size="sm"
            variant="outline"
            loading={updateStatusMutation.isPending}
            onClick={() => handleStatusChange("UNPAID")}
          >
            Mark Unpaid
          </Button>
        ) : (
          <Button
            size="sm"
            loading={updateStatusMutation.isPending}
            onClick={() => handleStatusChange("PAID")}
          >
            Mark Paid
          </Button>
        )}
      </div>

      {error && <p className="body-sm text-destructive">{error}</p>}
    </div>
  );
}
