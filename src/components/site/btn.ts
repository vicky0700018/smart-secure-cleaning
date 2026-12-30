import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const btnVariants = cva(
  "inline-flex items-center justify-center gap-2 rounded-full font-semibold whitespace-nowrap transition-all duration-200 focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-60 [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        primary:
          "bg-brand text-brand-foreground shadow-soft hover:-translate-y-0.5 hover:bg-primary",
        navy: "bg-primary text-primary-foreground shadow-soft hover:-translate-y-0.5 hover:bg-brand",
        sky: "bg-sky text-sky-foreground shadow-soft hover:-translate-y-0.5 hover:brightness-105",
        whatsapp:
          "bg-success text-success-foreground shadow-soft hover:-translate-y-0.5 hover:brightness-110",
        outline: "border border-brand/30 bg-card text-brand hover:border-brand hover:bg-accent",
        light:
          "border border-primary-foreground/45 text-primary-foreground hover:bg-primary-foreground/10",
        white: "bg-card text-primary shadow-soft hover:-translate-y-0.5 hover:bg-secondary",
      },
      size: {
        sm: "h-9 px-4 text-sm",
        md: "h-11 px-5 text-sm",
        lg: "h-12 px-7 text-base",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  },
);

export function btn(options?: VariantProps<typeof btnVariants> & { className?: string }) {
  return cn(btnVariants(options));
}
