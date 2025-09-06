import { z } from "zod";

export const onboardingSchema = z.object({
  firstName: z.string().min(2, "First Name is Required"),
  lastName: z.string().min(2, "Last Name is Required"),
  address: z.string().min(3, "Address is Required"),
});

export const invoiceSchema = z.object({
  invoiceName: z.string().min(1, "Invoice Name is Required"),
  total: z.number().min(1, "1$ is minimum"),
  status: z.enum(["PAID", "PENDING"]).default("PENDING"),
  date: z.string().min(1, "Date is requried"),
  dueDate: z.number().min(1, "Due Date is requried"),
  fromName: z.string().min(1, "Your name is requried"),
  fromEmail: z.string().email("Your email is requried"),
  fromAddress: z.string().min(1, "Your address is requried"),
  clientName: z.string().min(1, "Client name is requried"),
  clientEmail: z.string().email("Client email is requried"),
  clientAddress: z.string().min(1, "Client address is requried"),
  currency: z.string().min(1, "Currency is requried"),
  invoiceNumber: z.number().min(1, "1$ is minimum"),
  note: z.string().optional(),

  invoiceItemDescription: z.string().min(1, "Description is requried"),
  invoiceItemQuantity: z.number().min(1, "1 is minimum"),
  invoiceItemRate: z.number().min(1, "1 is minimum"),
});
