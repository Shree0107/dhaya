import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import type { ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export const buttonVariants = cva(
  "group relative inline-flex min-h-12 items-center justify-center gap-3 overflow-hidden px-8 text-[0.75rem] font-semibold uppercase tracking-[0.2em] transition-colors duration-500 ease-[var(--ease-luxe)] disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        solid: "bg-espresso text-ivory hover:bg-cognac",
        outline: "border border-espresso/30 text-espresso hover:border-espresso hover:bg-espresso hover:text-ivory",
        light: "bg-ivory text-espresso hover:bg-tan hover:text-night",
        "outline-light": "border border-ivory/40 text-ivory hover:border-ivory hover:bg-ivory hover:text-espresso",
      },
      size: {
        default: "",
        lg: "min-h-14 px-10",
        sm: "min-h-11 px-5 text-[0.75rem]",
      },
    },
    defaultVariants: { variant: "solid", size: "default" },
  }
);

export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> &
  VariantProps<typeof buttonVariants> & { asChild?: boolean };

export function Button({ className, variant, size, asChild, ...props }: ButtonProps) {
  const Comp = asChild ? Slot : "button";
  return <Comp className={cn(buttonVariants({ variant, size }), className)} {...props} />;
}
