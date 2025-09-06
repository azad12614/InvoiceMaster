import { buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { AlertCircle, ArrowLeft, Mail } from "lucide-react";
import Link from "next/link";

export default function Verify() {
  return (
    <div className="min-h-screen w-full flex items-center justify-center">
      <Card className="w-[380px] px-5">
        <CardHeader className="text-center">
          <div className="mb-4 mx-auto flex size-20 items-center justify-center bg-blue-100 rounded-full">
            <Mail className="size-12 text-blue-500" />
          </div>
          <CardTitle className="text-2xl font-bold">Check your Email</CardTitle>
          <CardDescription>
            We have sent a verifcation link to your email address.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="mt-4 rounded-md bg-yellow-200">
            <div className="flex items-center p-2">
              <AlertCircle className="size-5 text-yellow-400" />
              <p className="text-yellow-700 px-4 text-sm font-medium">
                Be Sure to Check your Spam folder
              </p>
            </div>
          </div>
        </CardContent>
        <CardFooter>
          <Link
            href={"/"}
            className={buttonVariants({
              className: "w-full",
              variant: "outline",
            })}
          >
            <ArrowLeft /> Back to Homepage
          </Link>
        </CardFooter>
      </Card>
    </div>
  );
}
