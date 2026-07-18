"use client";

import { Download, Share2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import type { InvoiceDetail } from "@/types/invoice";

function formatCurrency(amount: number) {
  return `₹${amount.toLocaleString("en-IN")}`;
}

function buildShareText(invoice: InvoiceDetail) {
  return `Invoice ${invoice.invoiceNumber} for ${invoice.customer.name} — ${formatCurrency(invoice.totalAmount)}. ${window.location.href}`;
}

type InvoiceDetailsActionsProps = {
  invoice: InvoiceDetail;
};

export function InvoiceDetailsActions({ invoice }: InvoiceDetailsActionsProps) {
  function handleDownload() {
    // No PDF service on the backend — the browser's own print-to-PDF gives
    // a real downloadable file without adding a rendering dependency, and
    // print:hidden on the app chrome (sidebar/header/nav) keeps the output
    // to just the invoice.
    window.print();
  }

  async function handleShare() {
    const text = buildShareText(invoice);

    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share({ title: `Invoice ${invoice.invoiceNumber}`, text });
      } catch {
        // User dismissed the share sheet — nothing further to do.
      }
      return;
    }

    // No native share sheet (most desktop browsers) — open WhatsApp's own
    // share link directly instead of failing silently.
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");
  }

  return (
    <div className="flex gap-2 print:hidden">
      <Button variant="outline" size="sm" onClick={handleDownload}>
        <Download className="size-4" />
        Download
      </Button>
      <Button variant="outline" size="sm" onClick={handleShare}>
        <Share2 className="size-4" />
        Share
      </Button>
    </div>
  );
}
