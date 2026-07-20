"use client";

import { useState } from "react";
import Link from "next/link";
import { CheckCircle2, Download, Pencil, RotateCcw, Share2 } from "lucide-react";

import { buttonVariants, Button } from "@/components/ui/button";
import { downloadInvoicePdf, getInvoicePdfFile } from "@/lib/invoice-pdf";
import { ROUTES } from "@/lib/routes";
import { ApiError } from "@/services/interceptor";
import type { InvoiceDetail } from "@/types/invoice";
import { useUpdateInvoiceStatusMutation } from "../_query/invoice-details-query";

function formatCurrency(amount: number) {
  return `₹${amount.toLocaleString("en-IN")}`;
}

function buildShareText(invoice: InvoiceDetail) {
  return `Hi ${invoice.customer.name}, here is your Daily Bites invoice ${invoice.invoiceNumber} for ${formatCurrency(invoice.totalAmount)}. The PDF invoice is attached.`;
}

// WhatsApp's wa.me links need digits only, in full international format
// (country code + number, no leading 0/+/spaces). Numbers in this app are
// stored as plain local numbers, so a bare 10-digit number is assumed to be
// Indian and gets the country code prefixed; anything else is passed
// through as-is (it may already include one).
function toWhatsappDigits(rawNumber: string): string {
  const digits = rawNumber.replace(/\D/g, "");
  return digits.length === 10 ? `91${digits}` : digits;
}

type InvoiceDetailsActionsProps = {
  invoice: InvoiceDetail;
};

export function InvoiceDetailsActions({ invoice }: InvoiceDetailsActionsProps) {
  const [shareError, setShareError] = useState<string | null>(null);
  const [statusError, setStatusError] = useState<string | null>(null);
  const updateStatusMutation = useUpdateInvoiceStatusMutation(invoice.id);

  async function handleStatusChange(status: "PAID" | "UNPAID") {
    setStatusError(null);
    try {
      await updateStatusMutation.mutateAsync(status);
    } catch (err) {
      setStatusError(err instanceof ApiError ? err.message : "Failed to update invoice status.");
    }
  }

  function handleDownload() {
    downloadInvoicePdf(invoice);
  }

  async function handleShare() {
    setShareError(null);
    const text = buildShareText(invoice);
    const file = getInvoicePdfFile(invoice);

    // On browsers/devices that support sharing files (mostly mobile), this
    // opens the OS share sheet with the actual PDF attached — the user picks
    // WhatsApp (or anything else) from there and the file goes along with it.
    if (typeof navigator !== "undefined" && navigator.canShare?.({ files: [file] })) {
      try {
        await navigator.share({ files: [file], title: `Invoice ${invoice.invoiceNumber}`, text });
      } catch {
        // User dismissed the share sheet — nothing further to do.
      }
      return;
    }

    // No file-capable share sheet (most desktop browsers) — WhatsApp's own
    // wa.me links can't carry an attachment, so the PDF is downloaded here
    // and the chat opens with the message ready; the vendor attaches the
    // just-downloaded file manually.
    downloadInvoicePdf(invoice);

    if (!invoice.customer.whatsappNumber) {
      setShareError("This customer has no WhatsApp number on file — the PDF was downloaded instead.");
      return;
    }

    const number = toWhatsappDigits(invoice.customer.whatsappNumber);
    window.open(`https://wa.me/${number}?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");
  }

  return (
    <div className="flex flex-col gap-2 print:hidden">
      <div className="flex flex-wrap gap-2">
        {invoice.status === "PAID" ? (
          <Button
            variant="outline"
            size="sm"
            loading={updateStatusMutation.isPending}
            onClick={() => handleStatusChange("UNPAID")}
          >
            <RotateCcw className="size-4" />
            Mark Unpaid
          </Button>
        ) : (
          <Button
            size="sm"
            loading={updateStatusMutation.isPending}
            onClick={() => handleStatusChange("PAID")}
          >
            <CheckCircle2 className="size-4" />
            Mark Paid
          </Button>
        )}

        {invoice.status !== "PAID" && (
          <Link
            href={ROUTES.VENDOR.INVOICE_EDIT(String(invoice.id))}
            className={buttonVariants({ variant: "outline", size: "sm" })}
          >
            <Pencil className="size-4" />
            Edit
          </Link>
        )}
        <Button variant="outline" size="sm" onClick={handleDownload}>
          <Download className="size-4" />
          Download
        </Button>
        <Button variant="outline" size="sm" onClick={handleShare}>
          <Share2 className="size-4" />
          Share to WhatsApp
        </Button>
      </div>
      {statusError && <p className="body-sm text-destructive">{statusError}</p>}
      {shareError && <p className="body-sm text-on-surface-variant">{shareError}</p>}
    </div>
  );
}
