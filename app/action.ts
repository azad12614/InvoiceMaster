"use server";

import { requireUser } from "./utils/hooks";
import { parseWithZod } from "@conform-to/zod";
import { invoiceSchema, onboardingSchema } from "./utils/zodSchemas";
import prisma from "./utils/db";
import { redirect } from "next/navigation";
import { emailClient } from "./utils/mailtrap";
import { formatCurrency } from "./utils/formatCurrency";

export async function onboardUser(prevState: any, formData: FormData) {
  const session = await requireUser();

  const submission = parseWithZod(formData, {
    schema: onboardingSchema,
  });

  if (submission.status !== "success") {
    return submission.reply();
  }

  const data = await prisma.user.update({
    where: {
      id: session.user?.id,
    },
    data: {
      firstName: submission.value.firstName,
      lastName: submission.value.lastName,
      address: submission.value.address,
    },
  });

  return redirect("/dashboard");
}

export async function createInvoice(prevState: any, formData: FormData) {
  const session = await requireUser();

  const submission = parseWithZod(formData, {
    schema: invoiceSchema,
  });

  if (submission.status !== "success") {
    return submission.reply();
  }

  const data = await prisma.invoice.create({
    data: {
      clientAddress: submission.value.clientAddress,
      clientEmail: submission.value.clientEmail,
      clientName: submission.value.clientName,
      currency: submission.value.currency,
      date: submission.value.date,
      dueDate: submission.value.dueDate,
      fromAddress: submission.value.fromAddress,
      fromEmail: submission.value.fromEmail,
      fromName: submission.value.fromName,
      invoiceItemDescription: submission.value.invoiceItemDescription,
      invoiceItemQuantity: submission.value.invoiceItemQuantity,
      invoiceItemRate: submission.value.invoiceItemRate,
      invoiceName: submission.value.invoiceName,
      invoiceNumber: submission.value.invoiceNumber,
      status: submission.value.status,
      total: submission.value.total,
      note: submission.value.note,
      userId: session.user?.id,
    },
  });

  const sender = {
    email: "hello@demomailtrap.co",
    name: "InvoiceMaster Test",
  };

  const recipients = [
    {
      email: "azad.jishan2003@gmail.com",
    },
  ];

  emailClient
    .send({
      from: sender,
      to: recipients,
      template_uuid: "3cda5fe7-eb86-41ed-8b6c-8058a9bfd576",
      template_variables: {
        clientName: data.clientName,
        invoiceNumber: data.invoiceNumber,
        dueDate: data.date.toDateString(),
        totalAmount: formatCurrency({
          amount: data.total,
          currency: data.currency,
        }),
        invoiceLink: `http://localhost:3000/api/invoice/${data.id}`,
      },
    })
    .then(console.log)
    .catch(console.error);

  return redirect("/dashboard/invoices");
}

export async function editInvoice(prevState: any, formData: FormData) {
  const session = await requireUser();

  const invoiceId = formData.get("invoiceId") as string;

  const submission = parseWithZod(formData, {
    schema: invoiceSchema,
  });

  if (submission.status !== "success") {
    return submission.reply();
  }

  if (!invoiceId) {
    return submission.reply({
      formErrors: ["Invoice ID is missing. Cannot update the invoice."],
    });
  }

  const data = await prisma.invoice.update({
    where: {
      id: invoiceId,
      userId: session.user?.id,
    },
    data: {
      ...submission.value,
    },
  });

  const sender = {
    email: "hello@demomailtrap.co",
    name: "InvoiceMaster Test",
  };

  const recipients = [
    {
      email: "azad.jishan2003@gmail.com",
    },
  ];

  emailClient
    .send({
      from: sender,
      to: recipients,
      template_uuid: "638eb6ca-1fa7-45e0-8b85-88097cd53e4c",
      template_variables: {
        clientName: data.clientName,
        invoiceNumber: data.invoiceNumber,
        dueDate: data.date.toDateString(),
        totalAmount: formatCurrency({
          amount: data.total,
          currency: data.currency,
        }),
        invoiceLink: `http://localhost:3000/api/invoice/${data.id}`,
      },
    })
    .then(console.log)
    .catch(console.error);

  // return submission.reply();
  return redirect("/dashboard/invoices");
}

export async function DeleteInvoice(invoiceId: string) {
  const session = await requireUser();
  const data = await prisma.invoice.delete({
    where: {
      userId: session.user?.id,
      id: invoiceId,
    },
  });

  return redirect("/dashboard/invoices");
}

export async function MarkAsPaidAction(invoiceId: string) {
  const session = await requireUser();
  const data = await prisma.invoice.update({
    where: {
      userId: session.user?.id,
      id: invoiceId,
    },
    data: {
      status: "PAID",
    },
  });

  return redirect("/dashboard/invoices");
}
