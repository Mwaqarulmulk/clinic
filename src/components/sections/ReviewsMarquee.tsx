"use client";

import { reviews } from "@/lib/reviews";
import { StarRating } from "@/components/ui/StarRating";

export function ReviewsMarquee() {
  const loop = [...reviews, ...reviews];

  return (
    <div
      className="group relative w-full overflow-hidden"
      role="region"
      aria-label="Patient reviews"
    >
      {/* Edge fades */}
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-neutral-50 to-transparent sm:w-32" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-neutral-50 to-transparent sm:w-32" />

      <div className="flex w-max animate-marquee gap-5 group-hover:[animation-play-state:paused]">
        {loop.map((r, i) => (
          <article
            key={`${r.name}-${i}`}
            className="w-[300px] shrink-0 rounded-2xl bg-white p-6 shadow-card ring-1 ring-clinic-100/60 sm:w-[360px]"
          >
            <div className="flex items-center gap-3">
              <span
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-sm font-bold text-white ${r.accent}`}
                aria-hidden
              >
                {r.initials}
              </span>
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-ink">{r.name}</p>
                <p className="text-xs text-ink-muted">{r.date}</p>
              </div>
            </div>
            <StarRating rating={r.rating} className="mt-3" size={14} />
            <p className="mt-3 line-clamp-4 text-sm leading-relaxed text-ink-soft">
              &ldquo;{r.text}&rdquo;
            </p>
            <p className="mt-3 text-xs font-semibold text-clinic-600">
              {r.treatment}
            </p>
          </article>
        ))}
      </div>
    </div>
  );
}
