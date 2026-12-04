import { z } from "zod";

/** Shared by the contact form (client) and /api/enquiry (server). */
export const enquirySchema = z.object({
  name: z.string().trim().min(2, "Please enter your full name.").max(100),
  company: z.string().trim().min(2, "Please enter your company name.").max(120),
  email: z.string().trim().email("Please enter a valid email address."),
  country: z.string().trim().min(2, "Please enter your country.").max(80),
  interest: z.string().min(1, "Please choose a product category."),
  quantity: z.string().min(1, "Please choose an approximate quantity."),
  message: z.string().trim().min(10, "Please tell us a little more (at least 10 characters).").max(4000),
  // Honeypot — real visitors never see or fill this field.
  website: z.string().max(0).optional(),
});

export type Enquiry = z.infer<typeof enquirySchema>;
