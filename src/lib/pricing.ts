import { formatPKR } from "./utils";

export interface Package {
  name: string;
  category: "Dental" | "Aesthetic" | "Membership";
  tagline: string;
  priceLabel: string;
  features: string[];
  featured?: boolean;
  badge?: string;
}

export const packages: Package[] = [
  {
    name: "Dental Health Check",
    category: "Dental",
    tagline: "The perfect twice-yearly checkup.",
    priceLabel: `${formatPKR(2000)} onwards`,
    features: [
      "Full dental examination",
      "Digital low-radiation X-ray",
      "Scaling & polishing",
      "Oral cancer screening",
      "Personalised home-care plan",
    ],
  },
  {
    name: "Complete Smile Makeover",
    category: "Dental",
    tagline: "Our flagship cosmetic transformation.",
    priceLabel: "From custom quote",
    featured: true,
    badge: "Most Popular",
    features: [
      "Digital smile design preview",
      "Premium porcelain veneers or crowns",
      "In-clinic whitening",
      "Custom night-guard included",
      "12-month aftercare & review",
    ],
  },
  {
    name: "Glow Membership",
    category: "Membership",
    tagline: "Year-round skin & dental maintenance.",
    priceLabel: `${formatPKR(6000)}/month`,
    badge: "Best Value",
    features: [
      "2x HydraFacials per year",
      "2x dental checkups & cleaning",
      "15% off all other treatments",
      "Priority WhatsApp booking",
      "Free annual skin consultation",
    ],
  },
  {
    name: "Aesthetic Starter",
    category: "Aesthetic",
    tagline: "Begin your skin journey.",
    priceLabel: `${formatPKR(5000)} onwards`,
    features: [
      "Choice of HydraFacial or peel",
      "Skin analysis & consultation",
      "Personalised treatment plan",
      "Take-home skincare guidance",
    ],
  },
];

export interface PricingTier {
  treatment: string;
  priceFrom: number;
  priceRange?: string;
  duration?: string;
}

export const dentalPricing: PricingTier[] = [
  { treatment: "Dental Checkup & Cleaning", priceFrom: 2000, duration: "30–45 min" },
  { treatment: "Composite Filling", priceFrom: 3000, duration: "45 min" },
  { treatment: "Ceramic Crown", priceFrom: 15000, priceRange: "₨15,000 – ₨35,000", duration: "2 visits" },
  { treatment: "Root Canal Treatment", priceFrom: 15000, priceRange: "₨15,000 – ₨30,000", duration: "1–2 visits" },
  { treatment: "Tooth Extraction", priceFrom: 2000, priceRange: "₨2,000 – ₨10,000", duration: "45 min" },
  { treatment: "Teeth Whitening", priceFrom: 12000, duration: "60 min" },
  { treatment: "Porcelain Veneer (per tooth)", priceFrom: 15000, priceRange: "₨15,000 – ₨30,000", duration: "2 visits" },
  { treatment: "Dental Implant", priceFrom: 80000, priceRange: "₨80,000 – ₨150,000", duration: "Multi-stage" },
  { treatment: "Kids' Dentistry", priceFrom: 1500, duration: "30 min" },
];

export const aestheticPricing: PricingTier[] = [
  { treatment: "HydraFacial", priceFrom: 5000, priceRange: "₨5,000 – ₨12,000", duration: "45–60 min" },
  { treatment: "Chemical Peel", priceFrom: 4000, priceRange: "₨4,000 – ₨15,000", duration: "30–45 min" },
  { treatment: "Micro-needling", priceFrom: 8000, duration: "60 min" },
  { treatment: "Botox (per area)", priceFrom: 15000, priceRange: "₨15,000 – ₨30,000", duration: "15 min" },
  { treatment: "Dermal Fillers", priceFrom: 25000, priceRange: "₨25,000 – ₨60,000", duration: "30–45 min" },
  { treatment: "PRP Therapy", priceFrom: 10000, priceRange: "₨10,000 – ₨25,000", duration: "60 min" },
  { treatment: "Laser Hair Removal", priceFrom: 3000, priceRange: "₨3,000 – ₨20,000", duration: "30–60 min" },
  { treatment: "Laser Skin Resurfacing", priceFrom: 8000, duration: "45 min" },
];

/* Headline stats for the "Why Choose Us" section. */
export const stats = [
  { value: "5,000+", label: "Happy Smiles Transformed" },
  { value: "15+", label: "Years Combined Experience" },
  { value: "5.0", label: "Star Google Rating" },
  { value: "100%", label: "Sterilisation Standards" },
];

/* "Why choose us" reasons. */
export const whyChooseUs = [
  {
    title: "Highest-Rated in Bahria Town",
    description:
      "A perfect 5.0-star rating from 300+ genuine Google reviews. Our patients are our best advertisement.",
  },
  {
    title: "Pain-Free, Modern Dentistry",
    description:
      "Rotary endodontics, digital X-rays and gentle techniques make even complex treatments comfortable.",
  },
  {
    title: "Aesthetic & Dental Under One Roof",
    description:
      "From veneers to HydraFacials — a complete beauty and health destination for the whole family.",
  },
  {
    title: "Premium, Calming Experience",
    description:
      "A spotless, beautifully designed clinic designed to put you completely at ease.",
  },
  {
    title: "Transparent, Fair Pricing",
    description:
      "Clear pricing with no surprises. We explain every option and every cost before we begin.",
  },
  {
    title: "WhatsApp-First Convenience",
    description:
      "Book, ask questions and get advice instantly on WhatsApp — the way Pakistan communicates.",
  },
];
