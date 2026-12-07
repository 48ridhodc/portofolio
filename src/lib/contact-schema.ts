import { z } from "zod";

export type ContactMessages = { name: string; email: string; subject: string; message: string };

export const contactSchemaFor = (m: ContactMessages) =>
  z.object({
    name: z.string().trim().min(2, m.name).max(80),
    email: z.string().trim().email(m.email).max(120),
    subject: z.string().trim().min(3, m.subject).max(120),
    message: z.string().trim().min(10, m.message).max(4000),
    /** Honeypot: real users never fill this in. */
    website: z.string().max(0).optional().or(z.literal("")),
    startedAt: z.number().optional(),
  });
export type ContactInput = z.infer<ReturnType<typeof contactSchemaFor>>;
