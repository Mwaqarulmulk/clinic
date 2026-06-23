import type { Metadata } from "next";
import { site } from "./constants";

const template = {
  title: {
    default: `${site.name} — Dental & Aesthetic Clinic | Bahria Town, Lahore`,
    template: `%s · ${site.name}`,
  },
  description: site.description,
  keywords: [
    "dentist Bahria Town",
    "dental clinic Lahore",
    "aesthetic clinic Bahria Town",
    "teeth whitening Lahore",
    "veneers Lahore",
    "Botox Bahria Town",
    "HydraFacial Lahore",
    "best dentist Lahore",
    "dental implants Lahore",
    "smile makeover Pakistan",
  ],
  authors: [{ name: site.name }],
  creator: site.name,
  metadataBase: new URL(site.url),
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_PK",
    url: site.url,
    siteName: site.name,
    title: `${site.name} — Dental & Aesthetic Clinic`,
    description: site.description,
    images: [
      {
        url: "/og-image.svg",
        width: 1200,
        height: 630,
        alt: `${site.name} — Dental & Aesthetic Clinic in Bahria Town, Lahore`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — Dental & Aesthetic Clinic`,
    description: site.description,
    images: ["/og-image.svg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  category: "health",
} satisfies Metadata;

export default template;

/** LocalBusiness + Organization JSON-LD for the whole site. */
export const organizationSchema = {
  "@context": "https://schema.org",
  "@type": ["Dentist", "MedicalBusiness", "HealthAndBeautyBusiness"],
  "@id": `${site.url}#organization`,
  name: site.legalName,
  alternateName: site.name,
  url: site.url,
  telephone: `+${site.phoneNumber}`,
  email: site.email,
  image: `${site.url}/og-image.svg`,
  priceRange: "₨₨",
  address: {
    "@type": "PostalAddress",
    streetAddress: site.address.line1,
    addressLocality: site.address.city,
    addressRegion: site.address.region,
    addressCountry: "PK",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 31.4132,
    longitude: 74.2386,
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "09:00",
      closes: "21:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Saturday",
      opens: "10:00",
      closes: "20:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Sunday",
      opens: "12:00",
      closes: "18:00",
    },
  ],
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "5.0",
    reviewCount: String(site.reviewCount),
    bestRating: "5",
  },
  areaServed: { "@type": "City", name: "Lahore" },
  sameAs: [site.social.instagram, site.social.facebook],
};

/** Helper to build per-page metadata objects. */
export function pageMeta({
  title,
  description,
  path,
}: {
  title?: string;
  description?: string;
  path?: string;
}): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path ?? "/" },
    openGraph: {
      title: title ? `${title} · ${site.name}` : undefined,
      description,
      url: path ? `${site.url}${path}` : undefined,
    },
  };
}
