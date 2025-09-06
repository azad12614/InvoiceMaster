import prisma from "@/app/utils/db";
import { NextResponse } from "next/server";
import { jsPDF } from "jspdf";
import { formatCurrency } from "@/app/utils/formatCurrency";

export async function GET(
  request: Request,
  {
    params,
  }: {
    params: Promise<{ invoiceId: string }>;
  }
) {
  const { invoiceId } = await params;
  const data = await prisma.invoice.findUnique({
    where: {
      id: invoiceId,
    },
    select: {
      invoiceName: true,
      invoiceNumber: true,
      currency: true,
      fromName: true,
      fromEmail: true,
      fromAddress: true,
      clientName: true,
      clientEmail: true,
      clientAddress: true,
      date: true,
      dueDate: true,
      invoiceItemDescription: true,
      invoiceItemQuantity: true,
      invoiceItemRate: true,
      total: true,
      note: true,
    },
  });
  if (!data) {
    return NextResponse.json({ error: "Invoice Not Found" }, { status: 404 });
  }

  const pdf = new jsPDF({
    orientation: "portrait",
    unit: "mm",
    format: "a4",
  });

  pdf.setFont("helvetica", "bold");
  pdf.setFontSize(20);
  pdf.text(data.invoiceName, 20, 20);

  pdf.setFontSize(12);
  pdf.text("From", 20, 35);
  pdf.setFontSize(12);
  pdf.text("To", 120, 35);

  pdf.setFont("helvetica", "normal");
  pdf.setFontSize(10);
  pdf.text([data.fromName, data.fromEmail, data.fromAddress], 20, 40);
  pdf.setFontSize(10);
  pdf.text([data.clientName, data.clientEmail, data.clientAddress], 120, 40);

  pdf.setFontSize(10);
  pdf.text(`Invoice Number: #${data.invoiceNumber}`, 20, 60);
  pdf.text(`Date: ${data.date.toDateString()}`, 20, 65);
  pdf.text(`Due Date: ${data.dueDate}`, 20, 70);

  pdf.setFont("helvetica", "bold");
  pdf.setFontSize(10);
  pdf.text("Description", 20, 95);
  pdf.text("Quantity", 100, 95);
  pdf.text("Rate", 130, 95);
  pdf.text("Total", 160, 95);

  pdf.line(20, 97, 190, 97);

  pdf.setFont("helvetica", "normal");
  pdf.setFontSize(10);
  pdf.text(`${data.invoiceItemDescription}`, 20, 105);
  pdf.text(`${data.invoiceItemQuantity}`, 100, 105);
  pdf.text(
    `${formatCurrency({
      amount: data.invoiceItemRate,
      currency: data.currency,
    })}`,
    130,
    105
  );
  pdf.text(
    `${formatCurrency({ amount: data.total, currency: data.currency })}`,
    160,
    105
  );

  pdf.line(20, 110, 190, 110);

  pdf.setFont("helvetica", "bold");
  pdf.setFontSize(10);
  pdf.text(`Total (${data.currency})`, 130, 120);
  pdf.text(
    `${formatCurrency({
      amount: data.total,
      currency: data.currency,
    })}`,
    160,
    120
  );

  if (data.note) {
    pdf.setFont("helvetica", "normal");
    pdf.setFontSize(10);
    pdf.text(`Note: ${data.note}`, 20, 135);
  }

  const pdfBuffer = Buffer.from(pdf.output("arraybuffer"));
  return new NextResponse(pdfBuffer, {
    headers: {
      "Content-type": "application/pdf",
      "Content-Disposition": "inline",
    },
  });
}
