import { MessageCircle } from "lucide-react";
import Image from "next/image";
import { Container, Section, SectionHeading } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Reveal } from "@/components/ui/Reveal";
import { ServiceCard } from "@/components/sections/ServiceCard";
import { ServiceFaq } from "@/components/sections/ServiceFaq";
import { ToothIcon } from "@/components/ui/BrandIcons";
import { Parallax } from "@/components/ui/Parallax";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { dentalServices } from "@/lib/services";
import { images } from "@/lib/images";
import { whatsappLink } from "@/lib/utils";
import { pageMeta } from "@/lib/metadata";

export const metadata = pageMeta({
  title: "Dental Services",
  description:
    "Complete dental care at Smile District — checkups, fillings, root canals, whitening, veneers, implants and kids' dentistry in Bahria Town, Lahore.",
  path: "/services/dental",
});

// Aggregate all dental FAQs into one schema
const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: dentalServices.flatMap((s) =>
    s.faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    }))
  ),
};

// Individual MedicalProcedure schemas for each dental service
const medicalProcedures = dentalServices.map((s) => ({
  "@context": "https://schema.org",
  "@type": "MedicalProcedure",
  name: s.name,
  description: s.description,
  procedureType: "http://schema.org/SurgicalProcedure",
  preparation: "Consultation required",
  howPerformed: s.benefits.join("; "),
  status: "http://schema.org/CompletedProcedure",
  code: {
    "@type": "MedicalCode",
    code: s.slug,
    codingSystem: "Smile District Internal",
  },
}));

export default function DentalServicesPage() {
  const allFaqs = dentalServices.flatMap((s) => s.faqs);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      {medicalProcedures.map((proc, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(proc) }}
        />
      ))}

      {/* Hero */}
      <Section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-clinic-50 via-cream to-cream" />
        <Container>
          <div className="grid items-center gap-10 lg:grid-cols-[1.4fr_1fr]">
            <div>
              <Reveal>
                <Breadcrumbs
                  items={[
                    { label: "Services", href: "/services" },
                    { label: "Dental Care" },
                  ]}
                />
              </Reveal>
              <Reveal delay={40}>
                <Badge tone="clinic">
                  <ToothIcon width={13} />
                  Dental Care
                </Badge>
              </Reveal>
              <Reveal delay={80}>
                <h1 className="mt-5 font-display text-4xl font-bold leading-tight text-ink sm:text-5xl lg:text-[3.25rem]">
                  Dentistry that feels{" "}
                  <span className="text-gradient-clinic">calm & precise</span>
                </h1>
              </Reveal>
              <Reveal delay={160}>
                <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-soft">
                  From gentle checkups to complete smile makeovers, our dental
                  team uses the latest technology to keep your teeth healthy and
                  beautiful — comfortably.
                </p>
              </Reveal>
              <Reveal delay={240}>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Button
                    href={whatsappLink(
                      "Hi! I'd like to book a dental appointment."
                    )}
                    variant="whatsapp"
                    size="lg"
                  >
                    <MessageCircle size={20} />
                    Book on WhatsApp
                  </Button>
                  <Button href="/pricing" variant="outline" size="lg">
                    See Pricing
                  </Button>
                </div>
              </Reveal>
            </div>
            <Reveal delay={200} className="hidden lg:block">
              <Parallax offset={24}>
                <div className="relative">
                  <div className="absolute -inset-3 -z-10 rounded-[2rem] bg-gradient-to-br from-clinic-200/50 to-gold-200/40 blur-2xl" />
                  <div className="overflow-hidden rounded-[2rem] shadow-glow ring-4 ring-white/70">
                    <Image
                      src={images.dentalHero}
                      alt="Modern dental treatment room at Smile District"
                      width={640}
                      height={480}
                      priority
                      sizes="(max-width: 1024px) 0px, 480px"
                      className="aspect-[4/3] w-full object-cover"
                    />
                  </div>
                  <div className="absolute -bottom-4 -left-4 flex items-center gap-2 rounded-2xl bg-white p-3 shadow-card">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-clinic-100 text-clinic-600">
                      <ToothIcon width={22} />
                    </span>
                    <div>
                      <p className="text-sm font-bold text-ink">Pain-free</p>
                      <p className="text-[11px] text-ink-muted">modern dentistry</p>
                    </div>
                  </div>
                </div>
              </Parallax>
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* Services grid */}
      <Section muted id="all">
        <Container size="wide">
          <SectionHeading
            eyebrow="Our Treatments"
            title="Explore our dental services"
            intro="Tap any treatment to enquire instantly on WhatsApp, or scroll to read common questions."
            align="left"
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {dentalServices.map((s, i) => (
              <Reveal key={s.slug} delay={(i % 3) * 90}>
                <ServiceCard service={s} accent="clinic" />
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      {/* FAQs */}
      <Section>
        <Container>
          <SectionHeading
            eyebrow="Common Questions"
            title="Your dental questions, answered"
          />
          <div className="mt-12">
            <ServiceFaq faqs={allFaqs} />
          </div>
        </Container>
      </Section>
    </>
  );
}
