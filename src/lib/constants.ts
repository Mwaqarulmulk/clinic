/**
 * Central site configuration & constants.
 * Pulled from env where possible, with safe fallbacks so the site always renders.
 */

export const site = {
  name: "Smile District",
  legalName: "Smile District Dental & Aesthetic Clinic",
  tagline: "Your Smile, Our Passion",
  description:
    "Bahria Town's highest-rated dental & aesthetic clinic. Expert dentistry, advanced aesthetics, and a calming, premium experience — rated 5.0 on Google.",
  domain: "smiledistrict.pk",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://smiledistrict.pk",

  // Contact (env-backed with placeholders so dev always works)
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "923001234567",
  phoneNumber: process.env.NEXT_PUBLIC_PHONE_NUMBER ?? "923001234567",
  email: "info@smiledistrict.pk",

  // Address from the blueprint
  address: {
    line1: "Building 89-B, First Floor, Tulip Block",
    line2: "Sector C, Bahria Town",
    city: "Lahore",
    region: "Punjab",
    country: "Pakistan",
    full: "Building 89-B, First Floor, Tulip Block, Sector C, Bahria Town, Lahore",
    mapsQuery: "Smile+District+Dental+Bahria+Town+Sector+C+Lahore",
  },

  hours: [
    { day: "Monday – Friday", time: "9:00 AM – 9:00 PM" },
    { day: "Saturday", time: "10:00 AM – 8:00 PM" },
    { day: "Sunday", time: "12:00 PM – 6:00 PM" },
  ],

  social: {
    instagram: "https://instagram.com/smiledistrict.pk",
    facebook: "https://facebook.com/smiledistrict.pk",
  },

  rating: 5.0,
  reviewCount: 327,
  foundedYear: 2018,

  // Lead capture
  web3formsKey: process.env.NEXT_PUBLIC_WEB3FORMS_KEY ?? "YOUR_ACCESS_KEY",
} as const;

/** Primary navigation with mega-menu groupings. */
export const mainNav = [
  { label: "Home", href: "/" },
  {
    label: "Dental",
    href: "/services/dental",
    group: "dental",
    children: [
      { label: "All Dental Services", href: "/services/dental", featured: true },
      { label: "Checkups & Cleanings", href: "/services/dental#checkups" },
      { label: "Fillings & Crowns", href: "/services/dental#fillings" },
      { label: "Root Canal Treatment", href: "/services/dental#root-canal" },
      { label: "Teeth Whitening", href: "/services/dental#whitening" },
      { label: "Veneers & Smile Makeover", href: "/services/dental#veneers" },
      { label: "Dental Implants", href: "/services/dental#implants" },
      { label: "Kids' Dentistry", href: "/services/dental#pediatric" },
    ],
  },
  {
    label: "Aesthetic",
    href: "/services/aesthetic",
    group: "aesthetic",
    children: [
      {
        label: "All Aesthetic Services",
        href: "/services/aesthetic",
        featured: true,
      },
      { label: "HydraFacial", href: "/services/aesthetic#hydrafacial" },
      { label: "Chemical Peels", href: "/services/aesthetic#peels" },
      { label: "Botox", href: "/services/aesthetic#botox" },
      { label: "Dermal Fillers", href: "/services/aesthetic#fillers" },
      { label: "PRP Therapy", href: "/services/aesthetic#prp" },
      { label: "Laser Treatments", href: "/services/aesthetic#laser" },
    ],
  },
  { label: "Gallery", href: "/gallery" },
  { label: "Pricing", href: "/pricing" },
  { label: "Blog", href: "/blog" },
  { label: "About", href: "/about" },
] as const;

export const footerNav = {
  services: [
    { label: "General Dentistry", href: "/services/dental#checkups" },
    { label: "Cosmetic Dentistry", href: "/services/dental#veneers" },
    { label: "Aesthetic Treatments", href: "/services/aesthetic" },
    { label: "Kids' Dentistry", href: "/services/dental#pediatric" },
  ],
  clinic: [
    { label: "About Us", href: "/about" },
    { label: "Gallery", href: "/gallery" },
    { label: "Pricing & Packages", href: "/pricing" },
    { label: "Blog", href: "/blog" },
  ],
  support: [
    { label: "Contact", href: "/contact" },
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms of Service", href: "/terms" },
  ],
} as const;
