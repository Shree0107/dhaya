"use client";

import { useSearchParams } from "next/navigation";
import { useId, useState } from "react";
import { useForm, type FieldError } from "react-hook-form";
import { categories, contactPage } from "@/content/site";
import type { Enquiry } from "@/lib/enquiry-schema";
import { enquiryRules } from "@/lib/enquiry-rules";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const FALLBACK_ERROR = "We could not send your enquiry just now. Your details are kept: please try again, or email or WhatsApp us.";

const fieldBase =
  "peer mt-2 block w-full rounded-[2px] border-0 border-b border-espresso/25 bg-transparent px-0 py-3 text-base text-espresso placeholder:text-muted/60 transition-colors focus:border-cognac focus:ring-0 focus:outline-none";

function Field({
  label,
  error,
  children,
  id,
  className,
}: {
  label: string;
  error?: FieldError;
  children: React.ReactNode;
  id: string;
  className?: string;
}) {
  return (
    <div className={className}>
      <label htmlFor={id} className="eyebrow text-espresso-soft">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} role="alert" className="fade-in mt-2 text-sm text-error">
          {error.message}
        </p>
      )}
    </div>
  );
}

/** Native select with a thin chevron (appearance-none removes the browser's own). */
function Select(props: React.ComponentProps<"select">) {
  return (
    <div className="relative">
      <select {...props} className={cn(fieldBase, "appearance-none pr-8", props.className)} />
      <svg
        viewBox="0 0 20 20"
        aria-hidden
        className="pointer-events-none absolute right-1 bottom-4 h-4 w-4 text-espresso-soft"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
      >
        <path d="M5 8l5 5 5-5" />
      </svg>
    </div>
  );
}

/** Stitched-seam check mark that draws itself on success (CSS: .draw, see globals.css). */
function SuccessMark() {
  return (
    <svg viewBox="0 0 120 120" className="h-28 w-28" aria-hidden>
      <circle cx="60" cy="60" r="56" fill="none" className="draw stroke-gold" strokeWidth="1" pathLength={1} />
      <circle
        cx="60"
        cy="60"
        r="48"
        fill="none"
        className="fade-in stroke-gold [animation-delay:0.5s]"
        strokeWidth="1"
        strokeDasharray="3 4"
      />
      <path
        d="M38 61 L53 76 L84 45"
        fill="none"
        className="draw stroke-cognac [animation-delay:0.7s]"
        strokeWidth="2.5"
        strokeLinecap="square"
        pathLength={1}
      />
    </svg>
  );
}

export function ContactForm() {
  const params = useSearchParams();
  const uid = useId();
  const id = (n: string) => `${uid}-${n}`;
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [serverError, setServerError] = useState("");

  const product = params.get("product");
  const interest = params.get("interest");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<Enquiry>({
    mode: "onBlur",
    defaultValues: {
      interest: interest && (categories as readonly string[]).includes(interest) ? interest : "",
      quantity: "",
      message: product ? `I'm interested in the ${product}. ` : "",
    },
  });

  async function onSubmit(data: Enquiry) {
    setStatus("sending");
    setServerError("");
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      // A proxy or crash can return HTML instead of JSON: treat that as a failed send, not a crash.
      const json = (await res.json().catch(() => ({ ok: false }))) as { ok: boolean; error?: string };
      if (!res.ok || !json.ok) throw new Error(json.error ?? FALLBACK_ERROR);
      setStatus("done");
      reset();
    } catch (e) {
      // fetch() itself rejects when offline; its message ("Failed to fetch") is not for visitors.
      setServerError(e instanceof Error && e.message !== "Failed to fetch" ? e.message : FALLBACK_ERROR);
      setStatus("error");
    }
  }

  const aria = (name: keyof Enquiry) => ({
    id: id(name),
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `${id(name)}-error` : undefined,
  });

  return (
    <div className="relative min-h-[560px]">
      {status === "done" ? (
          <div role="status" className="fade-in flex min-h-[560px] flex-col items-center justify-center text-center">
            <SuccessMark />
            <h2 className="hero-fade h2 mt-10 [animation-delay:1s]">{contactPage.success.title}</h2>
            <p className="hero-fade mt-4 max-w-sm text-muted [animation-delay:1.2s]">{contactPage.success.text}</p>
            <button type="button" onClick={() => setStatus("idle")} className="eyebrow link-underline mt-10 min-h-11 py-3 text-espresso">
              Send another enquiry
            </button>
          </div>
        ) : (
          <form
            noValidate
            onSubmit={handleSubmit(onSubmit)}
            className="grid gap-x-8 gap-y-10 sm:grid-cols-2"
            aria-label="Enquiry form"
          >
            <Field id={id("name")} label="Full name *" error={errors.name}>
              <input {...register("name", enquiryRules.name)} {...aria("name")} autoComplete="name" className={fieldBase} />
            </Field>
            <Field id={id("company")} label="Company *" error={errors.company}>
              <input {...register("company", enquiryRules.company)} {...aria("company")} autoComplete="organization" className={fieldBase} />
            </Field>
            <Field id={id("email")} label="Email *" error={errors.email}>
              <input {...register("email", enquiryRules.email)} {...aria("email")} type="email" autoComplete="email" className={fieldBase} />
            </Field>
            <Field id={id("country")} label="Country *" error={errors.country}>
              <input {...register("country", enquiryRules.country)} {...aria("country")} autoComplete="country-name" className={fieldBase} />
            </Field>
            <Field id={id("interest")} label="Product interest *" error={errors.interest}>
              <Select {...register("interest", enquiryRules.interest)} {...aria("interest")}>
                <option value="" disabled>
                  Choose a category
                </option>
                {categories.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </Select>
            </Field>
            <Field id={id("quantity")} label="Approximate quantity *" error={errors.quantity}>
              <Select {...register("quantity", enquiryRules.quantity)} {...aria("quantity")}>
                <option value="" disabled>
                  Choose a range
                </option>
                {contactPage.quantityOptions.map((q) => (
                  <option key={q} value={q}>
                    {q}
                  </option>
                ))}
              </Select>
            </Field>
            <Field id={id("message")} label="Message *" error={errors.message} className="sm:col-span-2">
              <textarea {...register("message", enquiryRules.message)} {...aria("message")} rows={5} className={cn(fieldBase, "resize-y")} />
            </Field>

            {/* Honeypot */}
            <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
              <label htmlFor={id("website")}>Website</label>
              <input {...register("website")} id={id("website")} tabIndex={-1} autoComplete="off" />
            </div>

            <div className="flex flex-col gap-6 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-xs text-muted">* Required. We reply within one business day and never share your details.</p>
                <Button type="submit" size="lg" disabled={status === "sending"}>
                  {status === "sending" ? "Sending…" : "Send Enquiry"}
                </Button>
            </div>
            {status === "error" && (
              <p role="alert" className="text-sm text-error sm:col-span-2">
                {serverError}
              </p>
            )}
          </form>
        )}
    </div>
  );
}

