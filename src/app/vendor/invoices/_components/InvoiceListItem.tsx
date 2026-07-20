"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import type { KeyboardEvent, MouseEvent } from "react";
import { Download, Share2 } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { getInitials } from "@/lib/customer-display";
import { downloadInvoicePdf, getInvoicePdfFile } from "@/lib/invoice-pdf";
import { ROUTES } from "@/lib/routes";
import { cn } from "@/lib/utils";
import { ApiError } from "@/services/interceptor";
import type { Invoice, InvoiceDetail, InvoiceStatus } from "@/types/invoice";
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

// The list endpoint's flat Invoice shape carries everything buildInvoicePdf
// actually needs — this just re-nests the customer fields to match
// InvoiceDetail's shape rather than re-fetching the full detail record.
function toInvoiceDetailLike(invoice: Invoice): InvoiceDetail {
  return {
    id: invoice.id,
    invoiceNumber: invoice.invoiceNumber,
    customerId: invoice.customerId,
    subscriptionId: invoice.subscriptionId,
    periodStart: invoice.periodStart,
    periodEnd: invoice.periodEnd,
    subscriptionAmount: invoice.subscriptionAmount,
    extraMealsAmount: invoice.extraMealsAmount,
    totalAmount: invoice.totalAmount,
    status: invoice.status,
    isManual: invoice.isManual,
    paidAt: invoice.paidAt,
    createdAt: invoice.createdAt,
    items: invoice.items,
    customer: {
      name: invoice.customerName,
      phone: invoice.customerPhone,
      email: invoice.customerEmail,
      address: invoice.customerAddress,
      whatsappNumber: invoice.customerWhatsapp,
    },
    deliveryLogs: [],
    extraMeals: [],
  };
}

// Same digit-normalizing rule as the invoice details page's WhatsApp share.
function toWhatsappDigits(rawNumber: string): string {
  const digits = rawNumber.replace(/\D/g, "");
  return digits.length === 10 ? `91${digits}` : digits;
}

function buildShareText(invoice: Invoice) {
  return `Hi ${invoice.customerName}, here is your Daily Bites invoice ${invoice.invoiceNumber} for ${formatCurrency(invoice.totalAmount)}. The PDF invoice is attached.`;
}

type InvoiceListItemProps = {
  invoice: Invoice;
};

export function InvoiceListItem({ invoice }: InvoiceListItemProps) {
  const router = useRouter();
  const updateStatusMutation = useUpdateInvoiceStatusMutation();
  const [error, setError] = useState<string | null>(null);
  const [shareError, setShareError] = useState<string | null>(null);

  const contactLine = [invoice.customerPhone, invoice.customerEmail, invoice.customerAddress]
    .filter((field): field is string => Boolean(field))
    .join(" · ");

  function goToDetails() {
    router.push(ROUTES.VENDOR.INVOICE_DETAILS(String(invoice.id)));
  }

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.target !== event.currentTarget) return;
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      goToDetails();
    }
  }

  async function handleStatusChange(event: MouseEvent, status: "PAID" | "UNPAID") {
    event.stopPropagation();
    setError(null);
    try {
      await updateStatusMutation.mutateAsync({ id: invoice.id, status });
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Failed to update invoice.");
    }
  }

  function handleDownload(event: MouseEvent) {
    event.stopPropagation();
    downloadInvoicePdf(toInvoiceDetailLike(invoice));
  }

  async function handleShare(event: MouseEvent) {
    event.stopPropagation();
    setShareError(null);
    const detail = toInvoiceDetailLike(invoice);
    const text = buildShareText(invoice);
    const file = getInvoicePdfFile(detail);

    if (typeof navigator !== "undefined" && navigator.canShare?.({ files: [file] })) {
      try {
        await navigator.share({ files: [file], title: `Invoice ${invoice.invoiceNumber}`, text });
      } catch {
        // User dismissed the share sheet — nothing further to do.
      }
      return;
    }

    downloadInvoicePdf(detail);
    if (!invoice.customerWhatsapp) {
      setShareError("This customer has no WhatsApp number on file — the PDF was downloaded instead.");
      return;
    }
    const number = toWhatsappDigits(invoice.customerWhatsapp);
    window.open(`https://wa.me/${number}?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");
  }

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={goToDetails}
      onKeyDown={handleKeyDown}
      className="flex cursor-pointer flex-col gap-3 rounded-lg border border-border bg-card p-4 transition-colors hover:bg-accent"
    >
      <div className="flex items-start gap-3">
        <div className="label-md flex size-10 shrink-0 items-center justify-center rounded-full bg-secondary-container text-on-secondary-container">
          {getInitials(invoice.customerName)}
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <Link
              href={ROUTES.VENDOR.CUSTOMER_DETAILS(String(invoice.customerId))}
              onClick={(event) => event.stopPropagation()}
              className="body-md text-on-surface hover:text-primary hover:underline"
            >
              {invoice.customerName}
            </Link>
            {invoice.isManual && <Badge variant="outline">Manual</Badge>}
          </div>
          <p className="body-sm text-on-surface-variant">
            {invoice.invoiceNumber} · Due {formatDate(getInvoiceDueDate(invoice))}
          </p>
          {contactLine && (
            <p className="body-sm truncate text-on-surface-variant">{contactLine}</p>
          )}
        </div>

        <span
          className={cn(
            "label-sm shrink-0 rounded-full px-2.5 py-1",
            STATUS_STYLES[invoice.status]
          )}
        >
          {formatInvoiceStatus(invoice.status)}
        </span>
      </div>

      <div className="flex items-center justify-between gap-2 border-t border-border pt-3">
        <span className="headline-sm text-on-surface">
          {formatCurrency(invoice.totalAmount)}
        </span>

        <div className="flex items-center gap-1.5">
          <Button
            size="icon"
            variant="ghost"
            aria-label="Download invoice PDF"
            onClick={handleDownload}
          >
            <Download className="size-4" />
          </Button>
          <Button
            size="icon"
            variant="ghost"
            aria-label="Share invoice"
            onClick={handleShare}
          >
            <Share2 className="size-4" />
          </Button>
          {invoice.status === "PAID" ? (
            <Button
              size="sm"
              variant="outline"
              loading={updateStatusMutation.isPending}
              onClick={(event) => handleStatusChange(event, "UNPAID")}
            >
              Mark Unpaid
            </Button>
          ) : (
            <Button
              size="sm"
              loading={updateStatusMutation.isPending}
              onClick={(event) => handleStatusChange(event, "PAID")}
            >
              Mark Paid
            </Button>
          )}
        </div>
      </div>

      {error && <p className="body-sm text-destructive">{error}</p>}
      {shareError && <p className="body-sm text-on-surface-variant">{shareError}</p>}
    </div>
  );
}
