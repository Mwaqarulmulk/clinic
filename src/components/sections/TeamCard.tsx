"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import type { TeamMember } from "@/lib/team";
import { teamImageFor } from "@/lib/images";
import { cn } from "@/lib/utils";
import { CheckCircle2 } from "lucide-react";

/**
 * Team member card with a subtle 3D tilt on hover (desktop only).
 * Pointer-disabled on touch to keep taps stable (§2 hover-vs-tap).
 */
export function TeamCard({ member }: { member: TeamMember }) {
  const ref = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const onMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -py * 6, ry: px * 6 });
  };

  return (
    <div className="perspective h-full">
      <div
        ref={ref}
        onMouseMove={onMove}
        onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
        className="preserve-3d group relative h-full overflow-hidden rounded-3xl bg-white p-6 shadow-card ring-1 ring-clinic-100/60 transition-shadow duration-300 hover:shadow-glow"
        style={{
          transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
          transition: "transform 0.2s ease-out",
        }}
      >
        <div className="relative h-24 w-24 overflow-hidden rounded-full shadow-soft ring-4 ring-white/80">
          <Image
            src={teamImageFor(member.initials)}
            alt={`${member.name} - ${member.role}`}
            fill
            sizes="96px"
            className="object-cover"
          />
        </div>
        <h3 className="mt-5 text-lg font-semibold text-ink">{member.name}</h3>
        <p className="text-sm font-medium text-clinic-700">{member.role}</p>
        <p className="mt-0.5 text-xs text-ink-muted">{member.qualifications}</p>
        <p className="mt-3 text-sm leading-relaxed text-ink-soft">{member.bio}</p>
        <ul className="mt-4 space-y-1.5">
          {member.highlights.map((h) => (
            <li
              key={h}
              className="flex items-start gap-2 text-xs text-ink-soft"
            >
              <CheckCircle2 size={14} className="mt-0.5 shrink-0 text-clinic-500" />
              {h}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
