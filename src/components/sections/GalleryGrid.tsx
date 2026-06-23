"use client";

import { useState } from "react";
import { galleryItems, galleryCategories, type GalleryItem } from "@/lib/gallery";
import { BeforeAfterSlider } from "@/components/ui/BeforeAfterSlider";
import { cn } from "@/lib/utils";

export function GalleryGrid() {
  const [active, setActive] = useState<string>("all");

  const filtered: GalleryItem[] =
    active === "all"
      ? galleryItems
      : galleryItems.filter((g) => g.category === active);

  return (
    <div>
      {/* Filter pills */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        {galleryCategories.map((c) => (
          <button
            key={c.id}
            type="button"
            onClick={() => setActive(c.id)}
            aria-pressed={active === c.id}
            className={cn(
              "rounded-full px-4 py-2 text-sm font-medium transition-colors",
              active === c.id
                ? "bg-clinic-600 text-white shadow-soft"
                : "bg-white text-ink-soft ring-1 ring-clinic-200 hover:bg-clinic-50"
            )}
          >
            {c.label}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((item) => (
          <figure key={item.id} className="transition-all duration-300">
            <BeforeAfterSlider
              before={item.before}
              after={item.after}
              className="shadow-card"
            />
            <figcaption className="mt-4">
              <span className="inline-block rounded-full bg-clinic-50 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-clinic-700">
                {item.category.replace("-", " ")}
              </span>
              <h3 className="mt-2 text-base font-semibold text-ink">
                {item.title}
              </h3>
              <p className="mt-1 text-sm text-ink-soft">{item.description}</p>
            </figcaption>
          </figure>
        ))}
      </div>

      {filtered.length === 0 ? (
        <p className="mt-10 text-center text-ink-muted">
          No results in this category yet.
        </p>
      ) : null}
    </div>
  );
}
