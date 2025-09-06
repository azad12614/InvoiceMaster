import prisma from "@/app/utils/db";
import { requireUser } from "@/app/utils/hooks";
import { emailClient } from "@/app/utils/mailtrap";
import { error } from "console";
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
      template_uuid: "736dee6f-3ccb-4f00-ae41-f4ba7abd4389",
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
