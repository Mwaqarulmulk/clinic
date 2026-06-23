"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

/**
 * Draggable before/after comparison slider.
 * Pointer + keyboard accessible (§1 keyboard-nav, §2 touch). Uses only
 * transform/clip for animation (§7 transform-performance).
 */
export function BeforeAfterSlider({
  before,
  after,
  labelBefore = "Before",
  labelAfter = "After",
  className,
}: {
  before: { from: string; to: string; image?: string; filter?: string };
  after: { from: string; to: string; image?: string; filter?: string };
  labelBefore?: string;
  labelAfter?: string;
  className?: string;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState(50);
  const dragging = useRef(false);

  const setFromClientX = useCallback((clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPos(Math.max(0, Math.min(100, pct)));
  }, []);

  useEffect(() => {
    const move = (e: PointerEvent) => {
      if (!dragging.current) return;
      setFromClientX(e.clientX);
    };
    const up = () => (dragging.current = false);
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
    };
  }, [setFromClientX]);

  return (
    <div
      ref={containerRef}
      className={cn(
        "relative aspect-[4/3] w-full select-none overflow-hidden rounded-2xl ring-1 ring-clinic-100",
        className
      )}
      onPointerDown={(e) => {
        dragging.current = true;
        setFromClientX(e.clientX);
      }}
    >
      {/* Before (full) */}
      <div className="absolute inset-0" aria-hidden>
        {before.image ? (
          <div className="relative h-full w-full" style={{ filter: before.filter }}>
            <Image
              src={before.image}
              alt={labelBefore}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className="object-cover"
              priority={false}
            />
          </div>
        ) : (
          <div
            className="h-full w-full"
            style={{
              background: `linear-gradient(135deg, ${before.from}, ${before.to})`,
            }}
          />
        )}
      </div>
      <span className="absolute left-3 top-3 rounded-full bg-black/60 px-3 py-1 text-xs font-semibold text-white backdrop-blur">
        {labelBefore}
      </span>

      {/* After (clipped) */}
      <div
        className="absolute inset-0"
        style={{
          clipPath: `inset(0 0 0 ${pos}%)`,
        }}
        aria-hidden
      >
        {after.image ? (
          <div className="relative h-full w-full" style={{ filter: after.filter }}>
            <Image
              src={after.image}
              alt={labelAfter}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className="object-cover"
              priority={false}
            />
          </div>
        ) : (
          <div
            className="h-full w-full"
            style={{
              background: `linear-gradient(135deg, ${after.from}, ${after.to})`,
            }}
          />
        )}
      </div>
      <span className="absolute right-3 top-3 rounded-full bg-clinic-600/80 px-3 py-1 text-xs font-semibold text-white backdrop-blur">
        {labelAfter}
      </span>

      {/* Handle */}
      <div
        className="absolute inset-y-0 z-10 w-0.5 bg-white shadow-[0_0_0_1px_rgba(20,184,160,0.3)]"
        style={{ left: `${pos}%`, transform: "translateX(-50%)" }}
      >
        {/* Pulsing visual indicator */}
        <div className="absolute left-1/2 top-1/2 h-11 w-11 -translate-x-1/2 -translate-y-1/2 rounded-full bg-clinic-400/35 animate-pulse-ring pointer-events-none" />

        <button
          type="button"
          aria-label={`Reveal ${labelAfter}. Use left and right arrow keys.`}
          aria-valuenow={Math.round(pos)}
          aria-valuemin={0}
          aria-valuemax={100}
          role="slider"
          className="absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 cursor-ew-resize items-center justify-center rounded-full bg-white text-clinic-600 shadow-card ring-1 ring-clinic-200 transition-transform hover:scale-110 focus-visible:ring-2 focus-visible:ring-clinic-500"
          onPointerDown={(e) => {
            e.stopPropagation();
            dragging.current = true;
          }}
          onKeyDown={(e) => {
            if (e.key === "ArrowLeft") setPos((p) => Math.max(0, p - 4));
            if (e.key === "ArrowRight") setPos((p) => Math.min(100, p + 4));
          }}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden>
            <path
              d="M9 7l-5 5 5 5M15 7l5 5-5 5"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </div>
    </div>
  );
}
