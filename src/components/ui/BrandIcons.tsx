import React from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

export interface BrandIconProps extends React.ComponentPropsWithoutRef<"svg"> {
  size?: number | string;
}

const base = ({ size, ...props }: BrandIconProps) => {
  const s = size ?? props.width ?? props.height ?? 24;
  return {
    width: s,
    height: s,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.75,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
    focusable: false,
    ...props,
  };
};

/* --- Tooth (primary brand glyph) --- */
export function ToothIcon(props: BrandIconProps) {
  return (
    <svg {...base(props)}>
      <path d="M12 2.5c-2.4 0-3.2 1.2-5 1.2C5 3.7 3.2 5 3.2 8.2c0 2 .7 3.6 1.3 5.6.4 1.4.5 3 .8 4.6.3 1.7.7 3.1 1.8 3.1 1 0 1.3-1.2 1.6-2.6.3-1.5.6-3.1 1.4-3.1s1.1 1.6 1.4 3.1c.3 1.4.6 2.6 1.6 2.6 1.1 0 1.5-1.4 1.8-3.1.3-1.6.4-3.2.8-4.6.6-2 1.3-3.6 1.3-5.6C20.8 5 19 3.7 17 3.7c-1.8 0-2.6-1.2-5-1.2Z" />
    </svg>
  );
}

export function SparkleIcon(props: BrandIconProps) {
  return (
    <svg {...base(props)}>
      <path d="M12 3l1.6 4.9L18.5 9.5 13.6 11.1 12 16l-1.6-4.9L5.5 9.5l4.9-1.6L12 3Z" />
      <path d="M19 14l.7 2 2 .7-2 .7-.7 2-.7-2-2-.7 2-.7.7-2Z" />
    </svg>
  );
}

export function SmileIcon(props: BrandIconProps) {
  return (
    <svg {...base(props)}>
      <circle cx="12" cy="12" r="9.5" />
      <path d="M8 14c1 1.4 2.4 2.2 4 2.2s3-.8 4-2.2" />
      <path d="M8.5 9.5h.01M15.5 9.5h.01" />
    </svg>
  );
}

export function ShieldIcon(props: BrandIconProps) {
  return (
    <svg {...base(props)}>
      <path d="M12 2.5l7 2.5v5.5c0 4.6-3 8.4-7 9.5-4-1.1-7-4.9-7-9.5V5l7-2.5Z" />
      <path d="M9 12l2 2 4-4" />
    </svg>
  );
}

export function StethoscopeIcon(props: BrandIconProps) {
  return (
    <svg {...base(props)}>
      <path d="M5.5 3v4.5a4 4 0 0 0 8 0V3" />
      <path d="M5.5 3h-1.5M13.5 3H15" />
      <path d="M9.5 15.5v1.5a3.5 3.5 0 0 0 7 0v-1.5" />
      <circle cx="18" cy="11" r="2" />
    </svg>
  );
}

export function SyringeIcon(props: BrandIconProps) {
  return (
    <svg {...base(props)}>
      <path d="M18 2l4 4" />
      <path d="M16.5 3.5l4 4" />
      <path d="M14 6l4 4-7.5 7.5L6.5 13.5 14 6Z" />
      <path d="M10 14l-6 6M6.5 13.5L4 16" />
    </svg>
  );
}

export function DropIcon(props: BrandIconProps) {
  return (
    <svg {...base(props)}>
      <path d="M12 3s6 6.5 6 10.5a6 6 0 0 1-12 0C6 9.5 12 3 12 3Z" />
    </svg>
  );
}

export function HeartPulseIcon(props: BrandIconProps) {
  return (
    <svg {...base(props)}>
      <path d="M19.5 8.5c0 4.5-7.5 9.5-7.5 9.5s-7.5-5-7.5-9.5a4 4 0 0 1 7.5-1.8A4 4 0 0 1 19.5 8.5Z" />
      <path d="M4.5 12h3l1.5-2.5L11 14l1.5-3h4" />
    </svg>
  );
}

export function BabyIcon(props: BrandIconProps) {
  return (
    <svg {...base(props)}>
      <circle cx="12" cy="7" r="3.5" />
      <path d="M6.5 11.5c.8 3.2 3 5.5 5.5 5.5s4.7-2.3 5.5-5.5" />
      <path d="M9.5 6.5h.01M14.5 6.5h.01" />
      <path d="M10.5 8.5c.5.5 2.5.5 3 0" />
    </svg>
  );
}

export function LaserIcon(props: BrandIconProps) {
  return (
    <svg {...base(props)}>
      <path d="M3 12h6" />
      <path d="M11 7l5 5-5 5" />
      <path d="M13 9l5 3-5 3" />
      <path d="M20 12h1.5" />
    </svg>
  );
}

export function MicroscopeIcon(props: BrandIconProps) {
  return (
    <svg {...base(props)}>
      <path d="M6 20h13" />
      <path d="M9 20a7 7 0 0 0 6.5-9.5" />
      <path d="M8 6l3-3 3 3-3 3-3-3Z" />
      <path d="M11 9v5" />
      <circle cx="11" cy="14" r="1.5" />
    </svg>
  );
}

export function StarIcon(props: BrandIconProps) {
  return (
    <svg {...base({ fill: "currentColor", stroke: "none", ...props })}>
      <path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 18.9 6.1 21l1.2-6.5L2.5 9.4l6.6-.9L12 2.5Z" />
    </svg>
  );
}

/* --- Brand logo mark rendering brand.png from the local files --- */
export function LogoMark({ className, size = 40, ...props }: { className?: string; size?: number; [key: string]: any }) {
  return (
    <Image
      src="/images/logo.png"
      alt="Smile District Logo"
      width={size}
      height={size}
      className={cn("select-none shrink-0", className)}
      priority
      {...props}
    />
  );
}
