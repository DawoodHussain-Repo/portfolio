import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-semibold transition-all duration-300 cursor-pointer disabled:pointer-events-none disabled:opacity-50 font-sans",
  {
    variants: {
      variant: {
        primary:
          "bg-surface-inverse text-text-inverse border border-border-primary hover:bg-surface-base hover:text-text-primary hover:-translate-y-0.5 hover:shadow-subtle",
        secondary:
          "bg-surface-base text-text-primary border border-border-primary hover:bg-surface-inverse hover:text-text-inverse hover:-translate-y-0.5 hover:shadow-subtle",
        ghost:
          "bg-transparent text-text-primary border-none hover:opacity-70 relative after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[2px] after:bg-border-primary after:transition-all hover:after:w-full",
        disabled:
          "bg-surface-subtle text-text-subtle border border-border-muted cursor-not-allowed pointer-events-none",
      },
      size: {
        default: "px-7 py-3.5 text-sm",
        sm: "px-4 py-2 text-xs",
        lg: "px-8 py-4 text-base",
        icon: "w-9 h-9 p-0 flex items-center justify-center",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => {
    return (
      <button
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { buttonVariants };
