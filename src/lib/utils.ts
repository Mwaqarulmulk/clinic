import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/** Merge Tailwind classes safely (resolves conflicts, dedupes). */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Format PKR with the rupee symbol and thousand separators (tabular figures). */
export function formatPKR(amount: number): string {
  return `₨${new Intl.NumberFormat("en-PK").format(amount)}`;
}

/** Build a wa.me link with an optional pre-filled message. */
export function whatsappLink(message?: string): string {
  const number = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "923000000000";
  const base = `https://wa.me/${number}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

/** tel: link from the env phone number. */
export function phoneLink(): string {
  const number = process.env.NEXT_PUBLIC_PHONE_NUMBER ?? "923000000000";
  return `tel:+${number}`;
}

/** Format a 92XXXXXXXXXX number for display (+92 300 0000000). */
export function formatPhone(raw?: string): string {
  const n = raw ?? process.env.NEXT_PUBLIC_PHONE_NUMBER ?? "923000000000";
  const m = n.replace(/^\+?92/, "").replace(/[\s-]/g, "");
  if (m.length === 10) return `+92 ${m.slice(0, 3)} ${m.slice(3)}`;
  return `+${n}`;
}

/** Reading time estimate from markdown/plain text. */
export function readingTime(text: string): string {
  const words = text.trim().split(/\s+/).length;
  return `${Math.max(1, Math.round(words / 200))} min read`;
}

/** Slugify a string. */
export function slugify(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}
