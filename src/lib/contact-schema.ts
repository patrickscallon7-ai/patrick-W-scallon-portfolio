import { z } from "zod";

/** Shared by the form (client) and the route (server). Validation always runs before any send. */
export const contactSchema = z.object({
  fullName: z.string().trim().min(2, "Please enter your name (at least 2 characters)."),
  email: z.string().trim().email("Please enter a valid email address."),
  subject: z.string().trim().max(120, "Subject must be 120 characters or fewer.").optional().default(""),
  message: z
    .string()
    .trim()
    .min(10, "Please write a message of at least 10 characters.")
    .max(5000, "Message must be 5,000 characters or fewer."),
  // Honeypot: real visitors leave this empty.
  website: z.string().optional().default(""),
});

export type ContactInput = z.infer<typeof contactSchema>;
export type ContactFieldErrors = Partial<Record<"fullName" | "email" | "message", string>>;
