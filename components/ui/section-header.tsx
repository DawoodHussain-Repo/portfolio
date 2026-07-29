import * as React from "react";
import { cn } from "@/lib/utils";

export interface SectionHeaderProps extends React.HTMLAttributes<HTMLDivElement> {
  title: string;
  subtitle?: string;
  align?: "center" | "left";
}

export function SectionHeader({
  title,
  subtitle,
  align = "center",
  className,
  ...props
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        "mb-12 md:mb-20 font-sans",
        align === "center" ? "text-center" : "text-left",
        className
      )}
      {...props}
    >
      <h2 className="text-3xl sm:text-5xl md:text-6xl font-display font-extrabold tracking-tight uppercase mb-4 text-text-primary">
        {title}
      </h2>
      {subtitle && (
        <p className="text-base sm:text-lg text-text-muted max-w-2xl mx-auto leading-relaxed font-sans font-medium">
          {subtitle}
        </p>
      )}
    </div>
  );
}
