"use client";

import { motion, useScroll, useSpring } from "framer-motion";

/**
 * A thin gradient progress bar fixed to the top of the viewport that fills
 * as the user scrolls. Subtle but adds a premium, alive feel. (§7 motion-meaning)
 * Hidden under reduced-motion via the width animation only — the bar still
 * renders but doesn't move because framer-motion respects reduced-motion
 * when configured globally.
 */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-[60] h-1 origin-left bg-gradient-to-r from-clinic-400 via-gold-400 to-blush-400"
    />
  );
}
