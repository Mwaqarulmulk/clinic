export interface GalleryItem {
  id: string;
  category: "smile-makeover" | "whitening" | "veneers" | "aesthetic" | "clinic";
  title: string;
  description: string;
  /** Before/after pair (either gradient placeholders or real photography). */
  before: { from: string; to: string; image?: string; filter?: string };
  after: { from: string; to: string; image?: string; filter?: string };
}

/**
 * Gallery items use realistic before/after photography from Unsplash.
 * To ensure pixel-perfect alignment, we use the same high-resolution photo
 * for both states but apply custom CSS filters to the "before" state (e.g.,
 * teeth staining, skin dullness, under-eye shadows).
 */
export const galleryItems: GalleryItem[] = [
  {
    id: "gm-1",
    category: "veneers",
    title: "Porcelain Veneer Smile Makeover",
    description: "8 upper porcelain veneers — correcting chips, shape and shade.",
    before: {
      from: "#94a3b8",
      to: "#cbd5e1",
      image: "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&w=800&q=80",
      filter: "contrast(0.95) saturate(0.8) sepia(0.3) brightness(0.88)",
    },
    after: {
      from: "#f8fafc",
      to: "#e2e8f0",
      image: "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&w=800&q=80",
    },
  },
  {
    id: "gm-2",
    category: "whitening",
    title: "Professional Teeth Whitening",
    description: "Single-session whitening lifted 6 shades brighter.",
    before: {
      from: "#a8a29e",
      to: "#d6d3d1",
      image: "https://images.unsplash.com/photo-1581585099522-f6ac2efe3a3b?auto=format&fit=crop&w=800&q=80",
      filter: "sepia(0.45) saturate(0.8) brightness(0.84)",
    },
    after: {
      from: "#fefce8",
      to: "#fef9c3",
      image: "https://images.unsplash.com/photo-1581585099522-f6ac2efe3a3b?auto=format&fit=crop&w=800&q=80",
    },
  },
  {
    id: "gm-3",
    category: "smile-makeover",
    title: "Full Smile Rehabilitation",
    description: "Combination of crowns, veneers and whitening for a total transformation.",
    before: {
      from: "#78716c",
      to: "#a8a29e",
      image: "https://images.unsplash.com/photo-1464863979621-258859e62245?auto=format&fit=crop&w=800&q=80",
      filter: "contrast(0.9) saturate(0.7) sepia(0.35) brightness(0.82)",
    },
    after: {
      from: "#ffffff",
      to: "#f5f5f4",
      image: "https://images.unsplash.com/photo-1464863979621-258859e62245?auto=format&fit=crop&w=800&q=80",
    },
  },
  {
    id: "gm-4",
    category: "aesthetic",
    title: "HydraFacial Glow",
    description: "Instant radiant glow after a single medical-grade facial.",
    before: {
      from: "#d6d3d1",
      to: "#e7e5e4",
      image: "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&w=800&q=80",
      filter: "saturate(0.55) contrast(1.15) brightness(0.84) grayscale(0.12)",
    },
    after: {
      from: "#fce7f3",
      to: "#fbcfe8",
      image: "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&w=800&q=80",
    },
  },
  {
    id: "gm-5",
    category: "veneers",
    title: "Gappy Smile Correction",
    description: "Veneers closed a natural gap for a fuller, balanced smile.",
    before: {
      from: "#a8a29e",
      to: "#d6d3d1",
      image: "https://images.unsplash.com/photo-1507652313519-d4e9174996dd?auto=format&fit=crop&w=800&q=80",
      filter: "sepia(0.28) brightness(0.88) contrast(0.95)",
    },
    after: {
      from: "#fafaf9",
      to: "#e7e5e4",
      image: "https://images.unsplash.com/photo-1507652313519-d4e9174996dd?auto=format&fit=crop&w=800&q=80",
    },
  },
  {
    id: "gm-6",
    category: "aesthetic",
    title: "Under-Eye Filler Refresh",
    description: "Dermal filler restored volume, erasing the tired look.",
    before: {
      from: "#a8a29e",
      to: "#d6d3d1",
      image: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=800&q=80",
      filter: "brightness(0.86) contrast(1.12) saturate(0.78)",
    },
    after: {
      from: "#fdf2f8",
      to: "#fce7f3",
      image: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=800&q=80",
    },
  },
  {
    id: "gm-7",
    category: "smile-makeover",
    title: "Worn Teeth Restoration",
    description: "Rebuilt worn edges with ceramic crowns for a youthful smile.",
    before: {
      from: "#8b8b8b",
      to: "#b3b3b3",
      image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=800&q=80",
      filter: "sepia(0.2) saturate(0.75) brightness(0.88)",
    },
    after: {
      from: "#ffffff",
      to: "#e5e5e5",
      image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=800&q=80",
    },
  },
  {
    id: "gm-8",
    category: "whitening",
    title: "Post-Whitening Polishing",
    description: "Whitening plus polishing for a celebrity-grade finish.",
    before: {
      from: "#b8b8b8",
      to: "#d1d5db",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=800&q=80",
      filter: "sepia(0.38) saturate(0.8) brightness(0.84)",
    },
    after: {
      from: "#ffffff",
      to: "#fde68a",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=800&q=80",
    },
  },
];

export const galleryCategories = [
  { id: "all", label: "All" },
  { id: "smile-makeover", label: "Smile Makeovers" },
  { id: "veneers", label: "Veneers" },
  { id: "whitening", label: "Whitening" },
  { id: "aesthetic", label: "Aesthetic" },
] as const;

/* Clinic ambiance shots (gradient placeholders). */
export const clinicScenes = [
  { label: "Reception & Waiting Lounge", from: "#ccfbef", to: "#99f6e0" },
  { label: "Treatment Room", from: "#f0fdf9", to: "#ccfbef" },
  { label: "Aesthetic Suite", from: "#fdf2f8", to: "#fce7f3" },
  { label: "Sterilisation Area", from: "#ecfeff", to: "#cffafe" },
  { label: "Digital X-Ray Lab", from: "#f5f5f4", to: "#e7e5e4" },
  { label: "Consultation Room", from: "#fef9c3", to: "#fef08a" },
];
