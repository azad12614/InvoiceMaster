import { MailtrapClient } from "mailtrap";

const TOKEN = process.env.MAILTRAP_TOKEN!;

export const emailClient = new MailtrapClient({ token: TOKEN });
