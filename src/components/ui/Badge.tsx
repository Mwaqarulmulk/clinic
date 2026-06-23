import { type ReactNode } from "react";
import { cn } from "@/lib/utils";

type Tone = "clinic" | "gold" | "blush" | "neutral" | "success" | "whatsapp";

const tones: Record<Tone, string> = {
  clinic: "bg-clinic-50 text-clinic-700 ring-clinic-200",
  gold: "bg-gold-50 text-gold-700 ring-gold-200",
  blush: "bg-blush-50 text-blush-700 ring-blush-200",
  neutral: "bg-neutral-100 text-ink-soft ring-neutral-200",
  success: "bg-emerald-50 text-emerald-700 ring-emerald-200",
  whatsapp: "bg-[#25D366]/10 text-[#1aa34f] ring-[#25D366]/30",
};

export function Badge({
  children,
  tone = "clinic",
  className,
}: {
  children: ReactNode;
  tone?: Tone;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ring-1 ring-inset",
        tones[tone],
        className
      )}
    >
      {children}
    </span>
  );
}
