"use client";

import { useEffect, type ReactNode } from "react";
import Lenis from "lenis";

/**
 * Smooth-scroll provider using Lenis (RAF-based, zero jank).
 * Honors prefers-reduced-motion by disabling smoothing entirely. (§1 reduced-motion)
 * Anchors (#...) still work — Lenis intercepts and animates them smoothly.
 */
export function SmoothScroll({ children }: { children: ReactNode }) {
  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    // Skip on low-end devices where smooth-scroll adds perceptible input lag.
    // @ts-expect-error deviceMemory is non-standard
    const lowMem = typeof navigator !== "undefined" && navigator.deviceMemory
      ? // @ts-expect-error deviceMemory is non-standard
        navigator.deviceMemory < 4
      : false;
    const slowCpu =
      typeof navigator !== "undefined" &&
      (navigator as unknown as { hardwareConcurrency?: number })
        .hardwareConcurrency !== undefined &&
      ((navigator as unknown as { hardwareConcurrency?: number })
        .hardwareConcurrency ?? 8) <= 4;

    if (prefersReduced || lowMem || slowCpu) {
      return; // leave native scrolling untouched
    }

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      // syncTouch keeps native momentum scrolling on mobile (faster, no lag).
      syncTouch: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.6,
    });

    let raf = 0;
    const loop = (time: number) => {
      lenis.raf(time);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      lenis.destroy();
    };
  }, []);

  return <>{children}</>;
}
