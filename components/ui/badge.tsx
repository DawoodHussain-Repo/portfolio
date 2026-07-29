import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 font-semibold transition-all uppercase tracking-wider font-sans",
  {
    variants: {
      variant: {
        outline: "border border-border-primary text-text-primary bg-surface-base",
        solid: "bg-surface-inverse text-text-inverse border border-border-primary",
        subtle: "bg-surface-muted text-text-muted border border-border-subtle",
        tech: "text-text-muted border border-border-muted hover:bg-surface-inverse hover:text-text-inverse hover:border-border-primary cursor-default text-xs tracking-normal font-medium px-4 py-2",
      },
      size: {
        default: "px-4 py-2 text-xs",
        sm: "px-3 py-1 text-[11px]",
        lg: "px-6 py-3 text-sm",
      },
    },
    defaultVariants: {
      variant: "outline",
      size: "default",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, size, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant, size }), className)} {...props} />
  );
}
