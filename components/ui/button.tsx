import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "relative inline-flex items-center justify-center whitespace-nowrap text-sm sm:text-base font-sans font-bold tracking-tight transition-all duration-200 cursor-pointer disabled:pointer-events-none disabled:opacity-50 rounded-xl select-none overflow-hidden group border-2 border-white shadow-[0_4px_0_0_#FFFFFF] hover:-translate-y-0.5 hover:shadow-[0_6px_0_0_#FFFFFF] active:translate-y-0.5 active:shadow-[0_2px_0_0_#FFFFFF]",
  {
    variants: {
      variant: {
        primary:
          "bg-accent-primary text-black hover:bg-accent-primary",
        secondary:
          "bg-surface-muted text-white hover:bg-surface-muted",
        ghost:
          "bg-transparent text-white border-transparent hover:border-accent-primary shadow-none hover:shadow-none",
        disabled:
          "bg-surface-muted text-text-subtle border-border-muted cursor-not-allowed pointer-events-none opacity-60 shadow-none hover:shadow-none",
      },
      size: {
        default: "px-6 py-2.5 text-sm sm:text-base",
        sm: "px-4 py-2 text-xs sm:text-sm",
        lg: "px-8 py-3 text-base sm:text-lg",
        icon: "w-10 h-10 p-0 flex items-center justify-center",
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
  ({ className, variant, size, children, ...props }, ref) => {
    return (
      <button
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      >
        {/* Foreground Content: Text & shadow colors remain fixed without hover shifts */}
        <span
          className={cn(
            "relative z-10 flex items-center justify-center gap-2 font-bold transition-colors duration-200",
            variant === "primary"
              ? "text-black [&_svg]:stroke-black"
              : "text-white [&_svg]:stroke-white"
          )}
        >
          {children}
        </span>
      </button>
    );
  }
);
Button.displayName = "Button";

export { buttonVariants };
