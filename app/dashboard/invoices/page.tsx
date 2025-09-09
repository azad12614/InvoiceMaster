import { InvoiceList } from "@/app/components/InvoiceList";
import { buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { PlusCircle } from "lucide-react";
import Link from "next/link";
import { Suspense } from "react";

export default async function InvoicesRoute() {
  return (
    <>
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-2xl font-bold">Invoices</CardTitle>
              <CardDescription>
                Manage your Invoices right here!
              </CardDescription>
            </div>
            <Link
              href="/dashboard/invoices/create"
              className={buttonVariants({})}
            >
              <PlusCircle /> Create Invoice
            </Link>
          </div>
        </CardHeader>
        <CardContent>
          <Suspense
            fallback={
              <>
                <Skeleton className="w-full h-[500px]" />
              </>
            }
          >
            <InvoiceList />
          </Suspense>
        </CardContent>
      </Card>
    </>
  );
}
