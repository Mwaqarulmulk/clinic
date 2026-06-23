"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState, type ReactNode } from "react";

/**
 * Lazy-loads + mounts the 3D hero canvas ONLY when:
 *  - the user has NOT requested reduced motion (§1 reduced-motion)
 *  - the device is capable (not tiny / low-power) (§3 lazy-load)
 *  - the hero is in (or near) the viewport (IntersectionObserver)
 *
 * Once mounted, the canvas is UNMOUNTED again when the hero scrolls well out
 * of view, so it isn't rendering frames while the user is far down the page.
 * SSR-safe via next/dynamic with ssr:false.
 */
const Scene = dynamic(() => import("./Hero3DScene"), { ssr: false });

export function Hero3D({ fallback }: { fallback?: ReactNode }) {
  const [enabled, setEnabled] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const tooSmall = window.innerWidth < 380;
    const lowMem =
      // @ts-expect-error deviceMemory is non-standard
      typeof navigator !== "undefined" && navigator.deviceMemory
        ? // @ts-expect-error deviceMemory is non-standard
          navigator.deviceMemory < 4
        : false;

    if (prefersReduced || tooSmall || lowMem) {
      return; // keep fallback
    }

    const el = ref.current;
    if (!el) return;

    // Mount when near viewport; unmount when far away (two-phase observer).
    const io = new IntersectionObserver(
      ([entry]) => setEnabled(entry.isIntersecting),
      { rootMargin: "200px 0px 200px 0px", threshold: 0 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className="absolute inset-0">
      {enabled ? <Scene /> : fallback}
    </div>
  );
}
