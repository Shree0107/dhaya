import type { RegisterOptions } from "react-hook-form";
import type { Enquiry } from "./enquiry-schema";

/**
 * Client-side validation rules for the contact form (react-hook-form built-ins, no extra bundle).
 * They mirror lib/enquiry-schema.ts, which the server uses as the source of truth.
 */
const text = (min: number, max: number, message: string): RegisterOptions<Enquiry> => ({
  validate: (v) => {
    const s = String(v ?? "").trim();
    return (s.length >= min && s.length <= max) || message;
  },
});

export const enquiryRules: Record<Exclude<keyof Enquiry, "website">, RegisterOptions<Enquiry>> = {
  name: text(2, 100, "Please enter your full name."),
  company: text(2, 120, "Please enter your company name."),
  email: {
    validate: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(v ?? "").trim()) || "Please enter a valid email address.",
  },
  country: text(2, 80, "Please enter your country."),
  interest: { required: "Please choose a product category." },
  quantity: { required: "Please choose an approximate quantity." },
  message: text(10, 4000, "Please tell us a little more (at least 10 characters)."),
};
