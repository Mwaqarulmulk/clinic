import type { ComponentType } from "react";
import type { BrandIconProps } from "@/components/ui/BrandIcons";
import {
  ToothIcon,
  SparkleIcon,
  StethoscopeIcon,
  SyringeIcon,
  DropIcon,
  LaserIcon,
  BabyIcon,
  ShieldIcon,
  HeartPulseIcon,
  MicroscopeIcon,
  SmileIcon,
} from "@/components/ui/BrandIcons";

type Icon = ComponentType<BrandIconProps>;


export type ServiceCategory = "dental" | "aesthetic";

export interface Service {
  slug: string;
  name: string;
  category: ServiceCategory;
  group: string;
  icon: Icon;
  tagline: string;
  description: string;
  benefits: string[];
  priceFrom?: number; // PKR
  priceRange?: string; // human-readable range
  duration?: string;
  faqs: { q: string; a: string }[];
}

/* ============ DENTAL ============ */
export const dentalServices: Service[] = [
  {
    slug: "checkups",
    name: "Checkups & Cleanings",
    category: "dental",
    group: "General Dentistry",
    icon: StethoscopeIcon,
    tagline: "Preventive care that keeps your smile healthy for life.",
    description:
      "Comprehensive dental exams, digital X-rays and professional scaling & polishing. We catch problems early — before they become painful and expensive.",
    benefits: [
      "Digital low-radiation X-rays",
      "Ultrasonic scaling & polishing",
      "Oral cancer screening included",
      "Personalised home-care plan",
    ],
    priceFrom: 2000,
    priceRange: "₨2,000 – ₨5,000",
    duration: "30–45 min",
    faqs: [
      {
        q: "How often should I get a checkup?",
        a: "Every 6 months for most patients. If you have gum disease or ongoing treatment, we may recommend visits every 3–4 months.",
      },
      {
        q: "Is scaling safe for enamel?",
        a: "Yes. Modern ultrasonic scaling removes tartar without damaging enamel — it actually protects your teeth by removing the bacteria that cause decay.",
      },
    ],
  },
  {
    slug: "fillings",
    name: "Fillings & Crowns",
    category: "dental",
    group: "General Dentistry",
    icon: ToothIcon,
    tagline: "Natural-looking restorations that rebuild & protect.",
    description:
      "Tooth-coloured composite fillings and durable ceramic crowns restore strength and beauty to damaged teeth — matched perfectly to your natural shade.",
    benefits: [
      "Mercury-free composite fillings",
      "Premium ceramic & zirconia crowns",
      "Shade-matched to your natural teeth",
      "Same-day fillings available",
    ],
    priceFrom: 3000,
    priceRange: "₨3,000 – ₨35,000",
    duration: "45–90 min",
    faqs: [
      {
        q: "Are white fillings as strong as metal ones?",
        a: "Modern composites bond directly to tooth structure and are extremely durable for most teeth. For heavy chewing loads we recommend ceramic or zirconia crowns.",
      },
    ],
  },
  {
    slug: "root-canal",
    name: "Root Canal Treatment",
    category: "dental",
    group: "General Dentistry",
    icon: ShieldIcon,
    tagline: "Painless, single-sitting root canals — save your tooth.",
    description:
      "Using rotary endodontics and modern anaesthesia, we remove infected pulp and seal the tooth — virtually pain-free, often in a single visit.",
    benefits: [
      "Single-sitting rotary endodontics",
      "Comfortable, anaesthesia-controlled",
      "Saves the natural tooth",
      "Sealed with a protective crown",
    ],
    priceFrom: 15000,
    priceRange: "₨15,000 – ₨30,000",
    duration: "60–90 min",
    faqs: [
      {
        q: "Is a root canal painful?",
        a: "With modern anaesthesia and rotary techniques, a root canal feels no different to a routine filling. Most patients report immediate relief afterwards.",
      },
      {
        q: "How many visits will it take?",
        a: "Most cases are completed in a single sitting. Complex cases with severe infection may require 2 visits.",
      },
    ],
  },
  {
    slug: "whitening",
    name: "Teeth Whitening",
    category: "dental",
    group: "Cosmetic Dentistry",
    icon: SparkleIcon,
    tagline: "A brighter, confident smile in a single visit.",
    description:
      "Professional in-clinic whitening lifts years of staining safely. Up to 8 shades brighter in one session — far more effective than home kits.",
    benefits: [
      "Up to 8 shades brighter",
      "Clinic-grade whitening gel",
      "Enamel-safe formula",
      "Visible results in one visit",
    ],
    priceFrom: 12000,
    priceRange: "₨12,000 – ₨25,000",
    duration: "60 min",
    faqs: [
      {
        q: "How long do results last?",
        a: "Typically 1–2 years depending on your diet and habits. Avoiding coffee, tea and tobacco extends results significantly.",
      },
      {
        q: "Will it make my teeth sensitive?",
        a: "Some patients notice mild sensitivity for 24–48 hours. We use desensitising agents to minimise this.",
      },
    ],
  },
  {
    slug: "veneers",
    name: "Veneers & Smile Makeover",
    category: "dental",
    group: "Cosmetic Dentistry",
    icon: SmileIcon,
    tagline: "Hand-crafted veneers for a flawless, natural smile.",
    description:
      "Ultra-thin porcelain veneers reshape, brighten and perfect your smile. Our smile-makeover process blends art and dentistry for results that look beautifully natural — not artificial.",
    benefits: [
      "Premium E-max & feldspathic porcelain",
      "Digital smile design preview",
      "Stain-resistant & long-lasting",
      "Minimally invasive preparation",
    ],
    priceFrom: 15000,
    priceRange: "₨15,000 – ₨30,000 / tooth",
    duration: "2 visits",
    faqs: [
      {
        q: "How many veneers do I need?",
        a: "Most smile makeovers involve 6–10 upper teeth for a balanced look. We design your smile digitally first so you preview the result before treatment.",
      },
      {
        q: "How long do porcelain veneers last?",
        a: "With good care, 10–15+ years. We provide a custom night-guard to protect your investment.",
      },
    ],
  },
  {
    slug: "implants",
    name: "Dental Implants",
    category: "dental",
    group: "Cosmetic Dentistry",
    icon: ToothIcon,
    tagline: "Permanent, natural-feeling tooth replacement.",
    description:
      "Titanium implants restore missing teeth with unmatched stability and longevity — they look, feel and function just like natural teeth.",
    benefits: [
      "Premium implant systems",
      "3D-guided placement",
      "Preserves jaw bone",
      "Lifetime solution with care",
    ],
    priceFrom: 80000,
    priceRange: "₨80,000 – ₨150,000",
    duration: "Multi-stage",
    faqs: [
      {
        q: "How long does the full process take?",
        a: "From placement to final crown is usually 3–4 months, allowing the implant to fuse with bone. A temporary is provided during healing.",
      },
    ],
  },
  {
    slug: "pediatric",
    name: "Kids' Dentistry",
    category: "dental",
    group: "Pediatric Dentistry",
    icon: BabyIcon,
    tagline: "Gentle, friendly dental care your child will love.",
    description:
      "A warm, playful environment that makes children feel safe. Preventive sealants, fluoride and gentle care build positive dental habits for life.",
    benefits: [
      "Child-friendly, anxiety-free environment",
      "Preventive sealants & fluoride",
      "Habit counselling (thumb-sucking, etc.)",
      "Early orthodontic assessment",
    ],
    priceFrom: 1500,
    priceRange: "₨1,500 – ₨15,000",
    duration: "30 min",
    faqs: [
      {
        q: "At what age should my child first visit?",
        a: "We recommend a first visit by age 1 or within 6 months of the first tooth — mostly to build comfort and check development.",
      },
    ],
  },
];

/* ============ AESTHETIC ============ */
export const aestheticServices: Service[] = [
  {
    slug: "hydrafacial",
    name: "HydraFacial",
    category: "aesthetic",
    group: "Skin Treatments",
    icon: DropIcon,
    tagline: "Deep-cleanse, exfoliate & hydrate in one glow-boosting treatment.",
    description:
      "A multi-step medical-grade facial that cleanses, exfoliates, extracts and hydrates — delivering instant, visible glow with zero downtime.",
    benefits: [
      "Instant visible glow",
      "No redness or downtime",
      "Suitable for all skin types",
      "Boosts collagen & hydration",
    ],
    priceFrom: 5000,
    priceRange: "₨5,000 – ₨12,000",
    duration: "45–60 min",
    faqs: [
      {
        q: "How often should I get a HydraFacial?",
        a: "Monthly treatments maintain results and keep skin glowing year-round. We'll tailor a plan to your skin goals.",
      },
    ],
  },
  {
    slug: "peels",
    name: "Chemical Peels",
    category: "aesthetic",
    group: "Skin Treatments",
    icon: DropIcon,
    tagline: "Resurface dull skin for a smoother, brighter complexion.",
    description:
      "Medical-grade peels target pigmentation, acne scars and uneven texture — revealing fresh, luminous skin beneath.",
    benefits: [
      "Reduces pigmentation & dark spots",
      "Fades acne scars",
      "Smooths fine lines",
      "Customised to skin depth",
    ],
    priceFrom: 4000,
    priceRange: "₨4,000 – ₨15,000",
    duration: "30–45 min",
    faqs: [
      {
        q: "Is there downtime after a peel?",
        a: "Light peels have none. Deeper peels may cause 3–5 days of mild peeling — we advise based on your schedule and goals.",
      },
    ],
  },
  {
    slug: "botox",
    name: "Botox",
    category: "aesthetic",
    group: "Anti-Aging",
    icon: SyringeIcon,
    tagline: "Smooth wrinkles & fine lines — natural-looking, never frozen.",
    description:
      "Precise, conservative Botox softens expression lines while keeping your face expressive. Administered by qualified practitioners.",
    benefits: [
      "Natural, rested appearance",
      "10-minute treatment",
      "Results in 3–7 days",
      "Lasts 3–4 months",
    ],
    priceFrom: 15000,
    priceRange: "₨15,000 – ₨30,000 / area",
    duration: "15 min",
    faqs: [
      {
        q: "Will I look 'frozen' or unnatural?",
        a: "No. We use a conservative, artful approach that softens lines while preserving your natural expressions.",
      },
    ],
  },
  {
    slug: "fillers",
    name: "Dermal Fillers",
    category: "aesthetic",
    group: "Anti-Aging",
    icon: SyringeIcon,
    tagline: "Restore volume, contour & definition with hyaluronic acid.",
    description:
      "Premium hyaluronic-acid fillers restore lost volume, define lips and cheeks, and smooth deep folds — with natural, harmonious results.",
    benefits: [
      "Hyaluronic-acid based, reversible",
      "Instant volume & lift",
      "Natural, balanced results",
      "Results last 9–18 months",
    ],
    priceFrom: 25000,
    priceRange: "₨25,000 – ₨60,000",
    duration: "30–45 min",
    faqs: [
      {
        q: "Are dermal fillers safe?",
        a: "Yes. We use only premium, FDA-cleared hyaluronic-acid fillers, which are naturally broken down by the body and fully reversible if desired.",
      },
    ],
  },
  {
    slug: "prp",
    name: "PRP Therapy",
    category: "aesthetic",
    group: "Anti-Aging",
    icon: HeartPulseIcon,
    tagline: "Vampire facial — your own growth factors for skin & hair renewal.",
    description:
      "Platelet-rich plasma from your own blood stimulates collagen and hair follicles — a powerful, natural regenerative treatment.",
    benefits: [
      "100% from your own blood",
      "Stimulates collagen & elastin",
      "Effective for hair restoration",
      "Improves skin texture & tone",
    ],
    priceFrom: 10000,
    priceRange: "₨10,000 – ₨25,000",
    duration: "60 min",
    faqs: [
      {
        q: "How many PRP sessions do I need?",
        a: "Most patients see best results from 3 sessions spaced 4 weeks apart, followed by maintenance every 6–12 months.",
      },
    ],
  },
  {
    slug: "laser",
    name: "Laser Treatments",
    category: "aesthetic",
    group: "Skin Treatments",
    icon: LaserIcon,
    tagline: "Targeted laser for hair removal, resurfacing & pigmentation.",
    description:
      "Advanced laser technology for safe, effective hair removal, scar resurfacing and pigmentation correction — tailored to South-Asian skin tones.",
    benefits: [
      "Diode & fractional lasers",
      "Calibrated for Asian skin",
      "Permanent hair reduction",
      "Improves tone & texture",
    ],
    priceFrom: 3000,
    priceRange: "₨3,000 – ₨20,000",
    duration: "30–60 min",
    faqs: [
      {
        q: "Is laser hair removal permanent?",
        a: "It produces long-term hair reduction (80–90% after a full course). Occasional maintenance keeps skin smooth.",
      },
    ],
  },
];

export const allServices: Service[] = [...dentalServices, ...aestheticServices];

export function getService(slug: string): Service | undefined {
  return allServices.find((s) => s.slug === slug);
}

export function servicesByCategory(category: ServiceCategory): Service[] {
  return allServices.filter((s) => s.category === category);
}

/** FAQ schema for service pages (SEO). */
export function faqSchemaFor(service: Service) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: service.faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}
