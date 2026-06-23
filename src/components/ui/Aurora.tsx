"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Lightweight mouse-tracking aurora blobs for ambient depth.
 * Uses CSS variables updated via rAF — no re-render cost. (§3 main-thread-budget)
 * Paused under prefers-reduced-motion.
 */
export function Aurora({
  className,
  variant = "clinic",
}: {
  className?: string;
  variant?: "clinic" | "sunset" | "blush";
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const onMove = (e: MouseEvent) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const x = (e.clientX / window.innerWidth) * 100;
        const y = (e.clientY / window.innerHeight) * 100;
        el.style.setProperty("--mx", `${x}%`);
        el.style.setProperty("--my", `${y}%`);
      });
    };
    window.addEventListener("mousemove", onMove);
    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  const palette =
    variant === "sunset"
      ? ["#f5c542", "#ec4899", "#14b8a0"]
      : variant === "blush"
      ? ["#f472b6", "#ec4899", "#a7f3d0"]
      : ["#14b8a0", "#2dd4b8", "#f5c542"];

  return (
    <div
      ref={ref}
      aria-hidden
      className={cn(
        "pointer-events-none absolute inset-0 -z-10 overflow-hidden",
        className
      )}
      style={
        {
          "--mx": "50%",
          "--my": "30%",
        } as React.CSSProperties
      }
    >
      <div
        className="absolute -left-1/4 top-0 h-[40rem] w-[40rem] rounded-full opacity-40 blur-3xl transition-[transform] duration-500 ease-out animate-float"
        style={{
          background: `radial-gradient(circle at var(--mx) var(--my), ${palette[0]}, transparent 60%)`,
        }}
      />
      <div
        className="absolute right-0 top-1/4 h-[32rem] w-[32rem] rounded-full opacity-30 blur-3xl animate-float"
        style={{
          background: `radial-gradient(circle, ${palette[1]}, transparent 60%)`,
          animationDelay: "-2s",
        }}
      />
      <div
        className="absolute bottom-0 left-1/3 h-[28rem] w-[28rem] rounded-full opacity-25 blur-3xl animate-float"
        style={{
          background: `radial-gradient(circle, ${palette[2]}, transparent 60%)`,
          animationDelay: "-4s",
        }}
      />
    </div>
  );
}
