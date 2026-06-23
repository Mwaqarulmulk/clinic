"use client";

import { motion, type Variants } from "framer-motion";
import type { ReactNode } from "react";

/**
 * Framer-motion powered entrance animations with spring physics.
 * All respect prefers-reduced-motion automatically (framer-motion global).
 * (§7 spring-physics, §7 exit-faster-than-enter, §7 stagger-sequence)
 */

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", stiffness: 90, damping: 18, mass: 0.8 },
  },
};

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.6 } },
};

export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.92 },
  show: {
    opacity: 1,
    scale: 1,
    transition: { type: "spring", stiffness: 140, damping: 16 },
  },
};

/** Container that staggers its children's entrance. */
export const staggerContainer = (stagger = 0.09, delay = 0): Variants => ({
  hidden: {},
  show: {
    transition: { staggerChildren: stagger, delayChildren: delay },
  },
});

/** Single reveal element — pair with a container using `staggerContainer`. */
export function MotionItem({
  children,
  className,
  variant = fadeUp,
}: {
  children: ReactNode;
  className?: string;
  variant?: Variants;
}) {
  return (
    <motion.div variants={variant} className={className}>
      {children}
    </motion.div>
  );
}

/** Standalone scroll-triggered reveal (no parent container needed). */
export function RevealMotion({
  children,
  className,
  variant = fadeUp,
  delay = 0,
  once = true,
}: {
  children: ReactNode;
  className?: string;
  variant?: Variants;
  delay?: number;
  once?: boolean;
}) {
  return (
    <motion.div
      className={className}
      variants={variant}
      initial="hidden"
      whileInView="show"
      viewport={{ once, margin: "-60px" }}
      transition={{ delay }}
    >
      {children}
    </motion.div>
  );
}
