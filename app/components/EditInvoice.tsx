"use client";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useForm } from "@conform-to/react";
import { parseWithZod } from "@conform-to/zod";
import { CalendarIcon } from "lucide-react";
import { useActionState, useState } from "react";
import { editInvoice } from "../action";
import { invoiceSchema } from "../utils/zodSchemas";
import { SubmitButton } from "./SubmitButtons";
import { formatCurrency } from "../utils/formatCurrency";
import { Invoice } from "@/lib/generated/prisma";

interface iAppProps {
  data: Invoice;
}

export function EditInvoice({ data }: iAppProps) {
  const [lastResult, action] = useActionState(editInvoice, undefined);

  const [form, fields] = useForm({
    lastResult,
    defaultValue: {
      invoiceName: data.invoiceName,
      invoiceNumber: data.invoiceNumber,
      currency: data.currency,
      fromName: data.fromName,
      fromEmail: data.fromEmail,
      fromAddress: data.fromAddress,
      clientName: data.clientName,
      clientEmail: data.clientEmail,
      clientAddress: data.clientAddress,
      date: data.date.toISOString(),
      dueDate: data.dueDate,
      invoiceItemDescription: data.invoiceItemDescription,
      invoiceItemQuantity: data.invoiceItemQuantity,
      invoiceItemRate: data.invoiceItemRate,
      note: data.note,
      total: data.total,
    },
    onValidate({ formData }) {
      return parseWithZod(formData, {
        schema: invoiceSchema,
      });
    },

    shouldValidate: "onBlur",
    shouldRevalidate: "onInput",
  });

  const [currency, setCurrency] = useState(`${fields.currency.initialValue}`);
  const [rate, setRate] = useState(fields.invoiceItemRate.initialValue);
  const [quantity, setQuantity] = useState(
    fields.invoiceItemQuantity.initialValue
  );
  const calTotal = (Number(quantity) || 0) * (Number(rate) || 0);
  const [selectedDate, setSelectedDate] = useState(data.date);

  return (
    <Card className="w-full max-w-4xl mx-auto">
      <CardContent className="p-6">
        <h1>Edit this</h1>
        <form id={form.id} action={action} onSubmit={form.onSubmit} noValidate>
          <input type="hidden" name="invoiceId" value={data.id} />
          <input
            type="hidden"
            name={fields.date.name}
            value={selectedDate.toISOString()}
          />
          <input type="hidden" name={fields.total.name} value={calTotal} />

          <div className="flex flex-col gap-1 w-fit mb-6">
            <div className="flex items-center gap-4">
              <Badge variant={"secondary"}>Draft</Badge>
              <Input
                name={fields.invoiceName.name}
                key={fields.invoiceName.key}
                defaultValue={fields.invoiceName.initialValue}
                placeholder="Text 123"
              />
            </div>
            <p className="text-sm text-red-500">{fields.invoiceName.errors}</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6 mb-6">
            <div>
              <Label>Invoice No.</Label>
              <div className="flex">
                <span className="px-3 border border-r-0 rounded-l-md bg-muted flex items-center">
                  #
                </span>
                <Input
                  name={fields.invoiceNumber.name}
                  key={fields.invoiceNumber.key}
                  defaultValue={fields.invoiceNumber.initialValue}
                  placeholder="0"
                  className="rounded-l-none"
                />
              </div>
              <p className="text-sm text-red-500">
                {fields.invoiceNumber.errors}
              </p>
            </div>
            <div>
              <Label>Currency</Label>
              <Select
                name={fields.currency.name}
                key={fields.currency.key}
                defaultValue={currency}
                onValueChange={(e) => setCurrency(e)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select Currency" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="USD">USD</SelectItem>
                  <SelectItem value="EUR">EUR</SelectItem>
                  <SelectItem value="BDT">BDT</SelectItem>
                </SelectContent>
              </Select>
              <p className="text-sm text-red-500">{fields.currency.errors}</p>
            </div>
          </div>
          <div className="grid md:grid-cols-2 gap-6 mb-6">
            <div>
              <Label>From</Label>
              <div className="space-y-2">
                <Input
                  name={fields.fromName.name}
                  key={fields.fromName.key}
                  placeholder="Your Name"
                  defaultValue={fields.fromName.initialValue}
                />
                <p className="text-sm text-red-500">{fields.fromName.errors}</p>

                <Input
                  name={fields.fromEmail.name}
                  key={fields.fromEmail.key}
                  placeholder="Your Email"
                  defaultValue={fields.fromEmail.initialValue}
                />
                <p className="text-sm text-red-500">
                  {fields.fromEmail.errors}
                </p>

                <Input
                  name={fields.fromAddress.name}
                  key={fields.fromAddress.key}
                  placeholder="Your Address"
                  defaultValue={fields.fromAddress.initialValue}
                />
                <p className="text-sm text-red-500">
                  {fields.fromAddress.errors}
                </p>
              </div>
            </div>
            <div>
              <Label>To</Label>
              <div className="space-y-2">
                <Input
                  name={fields.clientName.name}
                  key={fields.clientName.key}
                  defaultValue={fields.clientName.initialValue}
                  placeholder="Client's Name"
                />
                <p className="text-sm text-red-500">
                  {fields.clientName.errors}
                </p>

                <Input
                  name={fields.clientEmail.name}
                  key={fields.clientEmail.key}
                  defaultValue={fields.clientEmail.initialValue}
                  placeholder="Client's Email"
                />
                <p className="text-sm text-red-500">
                  {fields.clientEmail.errors}
                </p>

                <Input
                  name={fields.clientAddress.name}
                  key={fields.clientAddress.key}
                  defaultValue={fields.clientAddress.initialValue}
                  placeholder="Client's Address"
                />
                <p className="text-sm text-red-500">
                  {fields.clientAddress.errors}
                </p>
              </div>
            </div>
          </div>
          <div className="grid md:grid-cols-2 gap-6 mb-6">
            <div>
              <Label>Date</Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button variant={"outline"}>
                    <CalendarIcon />
                    {selectedDate ? (
                      <p>{selectedDate.toDateString()}</p>
                    ) : (
                      <p>Pick A Date</p>
                    )}
                  </Button>
                </PopoverTrigger>
                <PopoverContent align="start">
                  <Calendar
                    className="w-1xs"
                    mode="single"
                    selected={selectedDate}
                    onSelect={(date) => setSelectedDate(date || new Date())}
                    disabled={(date) => {
                      const today = new Date();
                      today.setHours(0, 0, 0, 0);
                      return date < today;
                    }}
                  />
                </PopoverContent>
              </Popover>
              <p className="text-sm text-red-500">{fields.date.errors}</p>
            </div>
            <div>
              <Label>Invoice Due</Label>
              <Select
                name={fields.dueDate.name}
                key={fields.dueDate.key}
                defaultValue={fields.dueDate.initialValue}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select Due Date" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="0">Due on Reciept</SelectItem>
                  <SelectItem value="15">Net 15</SelectItem>
                  <SelectItem value="30">Net 30</SelectItem>
                </SelectContent>
              </Select>
              <p className="text-sm text-red-500">{fields.dueDate.errors}</p>
            </div>
          </div>
          <div>
            <div className="grid grid-cols-12 gap-4 mb-2 font-medium">
              <p className="col-span-6">Description</p>
              <p className="col-span-2">Quantity</p>
              <p className="col-span-2">Rate</p>
              <p className="col-span-2">Amount</p>
            </div>
            <div className="grid grid-cols-12 gap-4 mb-4">
              <div className="col-span-6">
                <Textarea
                  name={fields.invoiceItemDescription.name}
                  key={fields.invoiceItemDescription.key}
                  defaultValue={fields.invoiceItemDescription.initialValue}
                  placeholder="Item Name and Description"
                />
                <p className="text-sm text-red-500">
                  {fields.invoiceItemDescription.errors}
                </p>
              </div>
              <div className="col-span-2">
                <Input
                  name={fields.invoiceItemQuantity.name}
                  key={fields.invoiceItemQuantity.key}
                  placeholder="0"
                  type="number"
                  value={quantity}
                  onChange={(e) => setQuantity(e.target.value)}
                />
                <p className="text-sm text-red-500">
                  {fields.invoiceItemQuantity.errors}
                </p>
              </div>
              <div className="col-span-2">
                <Input
                  name={fields.invoiceItemRate.name}
                  key={fields.invoiceItemRate.key}
                  placeholder="0"
                  type="number"
                  value={rate}
                  onChange={(e) => setRate(e.target.value)}
                />
                <p className="text-sm text-red-500">
                  {fields.invoiceItemRate.errors}
                </p>
              </div>
              <div className="col-span-2">
                <Input
                  value={formatCurrency({
                    amount: calTotal,
                    currency: currency,
                  })}
                  disabled
                />
              </div>
            </div>
          </div>
          <div className="flex justify-end">
            <div className="w-1/3 font-medium">
              <div className="flex justify-between p-2">
                <span>SubTotal:</span>
                <span>
                  {formatCurrency({ amount: calTotal, currency: currency })}
                </span>
              </div>
              <div className="flex justify-between p-2 underline underline-offset-2">
                <span>Total ({currency}):</span>
                <span>
                  {formatCurrency({ amount: calTotal, currency: currency })}
                </span>
              </div>
            </div>
          </div>
          <div>
            <Label>Notes</Label>
            <Textarea
              name={fields.note.name}
              key={fields.note.key}
              defaultValue={fields.note.initialValue ?? undefined}
              placeholder="Add yout Note/s right here!!"
            />
            <p className="text-sm text-red-500">{fields.note.errors}</p>
          </div>
          <div className="flex items-center justify-end mt-6 w-40 ml-auto">
            <SubmitButton text="Update Invoice" />
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
