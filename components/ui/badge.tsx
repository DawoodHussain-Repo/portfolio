import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 font-mono text-[11px] font-medium tracking-widest uppercase transition-all rounded-none",
  {
    variants: {
      variant: {
        outline: "border border-border-primary text-text-primary bg-transparent",
        solid: "bg-accent-primary text-accent-inverse border border-accent-primary",
        subtle: "bg-surface-subtle text-text-muted border border-border-subtle",
        tech: "bg-surface-subtle text-text-muted border border-border-muted hover:border-accent-primary hover:text-accent-primary cursor-default px-3 py-1.5",
      },
      size: {
        default: "px-3 py-1.5",
        sm: "px-2.5 py-1 text-[10px]",
        lg: "px-4 py-2 text-xs",
      },
    },
    defaultVariants: {
      variant: "subtle",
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
