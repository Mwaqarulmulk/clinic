import { type ReactNode } from "react";
import { cn } from "@/lib/utils";

type CardProps = {
  children: ReactNode;
  className?: string;
  /** Glass morphism treatment instead of solid surface. */
  glass?: boolean;
  /** Hover lift + shadow treatment for interactive cards. */
  interactive?: boolean;
  as?: "div" | "article" | "li" | "section";
};

export function Card({
  children,
  className,
  glass = false,
  interactive = false,
  as: Tag = "div",
}: CardProps) {
  return (
    <Tag
      className={cn(
        "relative rounded-3xl p-6 sm:p-7 transition-all duration-300",
        glass ? "glass" : "bg-white shadow-card ring-1 ring-clinic-100/60",
        interactive &&
          "hover:-translate-y-1.5 hover:shadow-glow hover:ring-clinic-200",
        className
      )}
    >
      {children}
    </Tag>
  );
}
