import { jsPDF } from "jspdf";

import { buildInvoiceLineItems } from "@/lib/invoice-line-items";
import { formatInvoiceStatus, getInvoiceDueDate } from "@/types/invoice";
import type { InvoiceDetail } from "@/types/invoice";

function formatCurrency(amount: number) {
  return `Rs. ${amount.toLocaleString("en-IN")}`;
}

function formatDate(value: string) {
  return new Date(value).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
}

const PAGE_WIDTH = 210; // A4, mm
const MARGIN = 18;
const CONTENT_WIDTH = PAGE_WIDTH - MARGIN * 2;

// Renders the same data as the on-screen invoice detail page into a simple,
// single-page A4 PDF using jsPDF's own text/line primitives — no headless
// browser or server-side rendering dependency.
export function buildInvoicePdf(invoice: InvoiceDetail): jsPDF {
  const doc = new jsPDF({ unit: "mm", format: "a4" });
  let y = MARGIN;

  doc.setFont("helvetica", "bold");
  doc.setFontSize(20);
  doc.text("Daily Bites", MARGIN, y);
  doc.setFontSize(11);
  doc.setFont("helvetica", "normal");
  doc.text("INVOICE", PAGE_WIDTH - MARGIN, y, { align: "right" });
  y += 6;
  doc.setFontSize(10);
  doc.setTextColor(90);
  doc.text(invoice.invoiceNumber, PAGE_WIDTH - MARGIN, y, { align: "right" });
  doc.setTextColor(0);
  y += 10;

  doc.setDrawColor(210);
  doc.line(MARGIN, y, PAGE_WIDTH - MARGIN, y);
  y += 8;

  doc.setFont("helvetica", "bold");
  doc.setFontSize(11);
  doc.text("Billed To", MARGIN, y);
  doc.text("Billing Period", PAGE_WIDTH - MARGIN, y, { align: "right" });
  y += 6;

  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  doc.text(invoice.customer.name, MARGIN, y);
  doc.text(`${formatDate(invoice.periodStart)} - ${formatDate(invoice.periodEnd)}`, PAGE_WIDTH - MARGIN, y, {
    align: "right",
  });
  y += 5;

  const contactLine = [invoice.customer.phone, invoice.customer.email, invoice.customer.address]
    .filter((field): field is string => Boolean(field))
    .join("  |  ");
  if (contactLine) {
    doc.setTextColor(90);
    doc.text(doc.splitTextToSize(contactLine, CONTENT_WIDTH - 60), MARGIN, y);
    doc.setTextColor(0);
  }
  doc.text(`Due ${formatDate(getInvoiceDueDate(invoice))}`, PAGE_WIDTH - MARGIN, y, { align: "right" });
  y += 10;

  // Table header
  const colDate = MARGIN;
  const colItem = MARGIN + 30;
  const colPrice = PAGE_WIDTH - MARGIN;

  doc.setFillColor(245, 246, 248);
  doc.rect(MARGIN, y - 5, CONTENT_WIDTH, 8, "F");
  doc.setFont("helvetica", "bold");
  doc.setFontSize(9);
  doc.text("Date", colDate + 2, y);
  doc.text("Item", colItem, y);
  doc.text("Price", colPrice - 2, y, { align: "right" });
  y += 8;

  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);

  const rows = buildInvoiceLineItems(invoice);
  if (rows.length === 0) {
    doc.setTextColor(120);
    doc.text("No line items on this invoice.", colDate + 2, y);
    doc.setTextColor(0);
    y += 7;
  } else {
    for (const row of rows) {
      if (y > 270) {
        doc.addPage();
        y = MARGIN;
      }
      doc.text(row.date ? formatDate(row.date) : "-", colDate + 2, y);
      doc.text(doc.splitTextToSize(row.label, colItem - colDate - 30), colItem, y);
      doc.text(formatCurrency(row.price), colPrice - 2, y, { align: "right" });
      y += 7;
      doc.setDrawColor(235);
      doc.line(MARGIN, y - 3, PAGE_WIDTH - MARGIN, y - 3);
    }
  }

  y += 4;
  doc.setDrawColor(0);
  doc.line(MARGIN, y, PAGE_WIDTH - MARGIN, y);
  y += 8;

  doc.setFont("helvetica", "bold");
  doc.setFontSize(13);
  doc.text("Total", colItem, y);
  doc.text(formatCurrency(invoice.totalAmount), colPrice - 2, y, { align: "right" });
  y += 6;

  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);
  doc.setTextColor(120);
  doc.text(`Status: ${formatInvoiceStatus(invoice.status)}`, colItem, y);
  doc.setTextColor(0);

  doc.setFontSize(9);
  doc.setTextColor(150);
  doc.text("Thank you for your business.", MARGIN, 285);

  return doc;
}

export function getInvoicePdfFilename(invoice: InvoiceDetail): string {
  return `${invoice.invoiceNumber}.pdf`;
}

export function downloadInvoicePdf(invoice: InvoiceDetail): void {
  buildInvoicePdf(invoice).save(getInvoicePdfFilename(invoice));
}

export function getInvoicePdfFile(invoice: InvoiceDetail): File {
  const blob = buildInvoicePdf(invoice).output("blob");
  return new File([blob], getInvoicePdfFilename(invoice), { type: "application/pdf" });
}
