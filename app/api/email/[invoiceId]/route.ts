import prisma from "@/app/utils/db";
import { requireUser } from "@/app/utils/hooks";
import { emailClient } from "@/app/utils/mailtrap";
import { NextResponse } from "next/server";

export async function POST(
  request: Request,
  {
    params,
  }: {
    params: Promise<{ invoiceId: string }>;
  }
) {
  const session = await requireUser();
  const { invoiceId } = await params;
  const invoiceData = await prisma.invoice.findUnique({
    where: {
      id: invoiceId,
      userId: session.user?.id,
    },
  });

  if (!invoiceData) {
    return NextResponse.json({ error: "Invoice Not Found" }, { status: 404 });
  }

  const sender = {
    email: "hello@demomailtrap.co",
    name: "InvoiceMaster Test",
  };

  const recipients = [
    {
      email: "azad.jishan2003@gmail.com",
    },
  ];
  try {
    emailClient.send({
      from: sender,
      to: recipients,
      template_uuid: "e3df4d17-a3ae-4673-9e92-fd3ab04cab67",
      template_variables: {
        first_name: invoiceData.clientName,
        company_info_address: invoiceData.clientAddress,
      },
    });
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to send remainder email" },
      { status: 500 }
    );
  }
}
