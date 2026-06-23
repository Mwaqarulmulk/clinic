/**
 * Curated, license-free (Unsplash) photography for Smile District.
 * All served via next/image with the unsplash remote pattern in next.config.js.
 *
 * These replace the gradient placeholders across the site for a real,
 * professional look. Replace with the clinic's own photoshoot later —
 * the data shape stays identical.
 */

export const images = {
  /* ---- Hero / ambiance (smiles, confidence) ---- */
  heroSmile:
    "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&w=1400&q=80",
  brightSmile:
    "https://images.unsplash.com/photo-1564501049412-61c2a3083791?auto=format&fit=crop&w=900&q=80",
  confidentWoman:
    "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=900&q=80",

  /* ---- Clinic interior & equipment ---- */
  clinic: [
    {
      label: "Reception & Waiting Lounge",
      src: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=800&q=80",
    },
    {
      label: "Treatment Room",
      src: "https://images.unsplash.com/photo-1629909615184-74f495363b67?auto=format&fit=crop&w=800&q=80",
    },
    {
      label: "Dental Chair",
      src: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=800&q=80",
    },
    {
      label: "Sterilisation & Instruments",
      src: "https://images.unsplash.com/photo-1631549916768-4119b2e5f926?auto=format&fit=crop&w=800&q=80",
    },
    {
      label: "Aesthetic Suite",
      src: "https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&w=800&q=80",
    },
    {
      label: "Consultation Room",
      src: "https://images.unsplash.com/photo-1631815588090-d4bfec5b1ccb?auto=format&fit=crop&w=800&q=80",
    },
  ],

  /* ---- Team (professional headshots) ---- */
  team: {
    aysha:
      "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=600&q=80",
    omar: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=600&q=80",
    sana: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&w=600&q=80",
    bilal:
      "https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&w=600&q=80",
  },

  /* ---- Service category headers ---- */
  dentalHero:
    "https://images.unsplash.com/photo-1609840114035-3c981b782dfe?auto=format&fit=crop&w=1200&q=80",
  aestheticHero:
    "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=1200&q=80",

  /* ---- CTA ambiance ---- */
  ctaBg: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1400&q=80",
} as const;

/** Map team member initials → a real headshot for the About page cards. */
export function teamImageFor(initials: string): string {
  const map: Record<string, string> = {
    AK: images.team.aysha,
    OR: images.team.omar,
    SM: images.team.sana,
    BA: images.team.bilal,
  };
  return map[initials] ?? images.confidentWoman;
}
