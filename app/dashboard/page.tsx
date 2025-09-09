import { requireUser } from "../utils/hooks";
import { DashboardBlocks } from "../components/DashboardBlocks";
import { InvoiceGraph } from "../components/InvoiceGraph";
import { RecentInvoices } from "../components/RecentInvoices";
import prisma from "../utils/db";
import { EmptyState } from "../components/EmptyState";

async function getData(userId: string) {
  // await new Promise((resolve) => setTimeout(resolve, 2000));
  const data = await prisma.invoice.findMany({
    where: {
      userId: userId,
    },
    select: {
      id: true,
    },
  });
  return data;
}

export default async function DashboardRoute() {
  const session = await requireUser();
  const data = await getData(session.user?.id as string);
  return (
    <>
      {data.length === 0 ? (
        <EmptyState
          title="No Invoices Found!!!"
          description="Create an invoicce to see it right here"
          buttontext="Create Invoice"
          href="/dashboard/invoices/create"
        />
      ) : (
        <>
          <DashboardBlocks />
          <div className="grid gap-4 lg:grid-cols-3 md:gap-8">
            <div className="col-span-2">
              <InvoiceGraph />
            </div>
            <div className="col-span-1">
              <RecentInvoices />
            </div>
          </div>
        </>
      )}
    </>
  );
}
