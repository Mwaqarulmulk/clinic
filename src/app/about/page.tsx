import {
  Target,
  Eye,
  Heart,
  Sparkles,
  MessageCircle,
  Phone,
} from "lucide-react";
import { Container, Section, SectionHeading } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Reveal } from "@/components/ui/Reveal";
import { Timeline, type TimelineItem } from "@/components/sections/Timeline";
import { TeamCard } from "@/components/sections/TeamCard";
import {
  ToothIcon,
  StethoscopeIcon,
  LaserIcon,
  MicroscopeIcon,
  ShieldIcon,
  SparkleIcon,
} from "@/components/ui/BrandIcons";
import { team } from "@/lib/team";
import { site } from "@/lib/constants";
import { whatsappLink, phoneLink, formatPhone } from "@/lib/utils";
import { pageMeta } from "@/lib/metadata";

export const metadata = pageMeta({
  title: "About Us",
  description:
    "Meet the Smile District team — qualified dental and aesthetic specialists delivering world-class, anxiety-free care in Bahria Town, Lahore.",
  path: "/about",
});

const milestones: TimelineItem[] = [
  {
    year: "2018",
    title: "Smile District is founded",
    text: "Dr. Ayesha Khan opens the doors in Bahria Town with a vision: dentistry that feels calm, modern and genuinely caring.",
  },
  {
    year: "2020",
    title: "Perfect 5.0 rating reached",
    text: "Word of mouth grows rapidly and the clinic earns a flawless 5.0-star Google rating — which it has held ever since.",
  },
  {
    year: "2022",
    title: "Aesthetic division launches",
    text: "We expand into medical aesthetics — HydraFacials, Botox, fillers and laser — becoming a true dental + aesthetic destination.",
  },
  {
    year: "2024",
    title: "5,000+ smiles transformed",
    text: "We celebrate our five-thousandth happy patient, with families across Bahria Town trusting us with their care.",
  },
  {
    year: "2026",
    title: "New advanced laser suite",
    text: "We invest in next-generation laser technology calibrated specifically for South-Asian skin tones.",
  },
];

const values = [
  {
    icon: Heart,
    title: "Compassion First",
    text: "Every patient is treated like family. We listen, explain, and never rush.",
  },
  {
    icon: Target,
    title: "Clinical Excellence",
    text: "Continuous training, premium materials and the latest technology — always.",
  },
  {
    icon: Eye,
    title: "Honesty & Transparency",
    text: "Clear pricing, honest advice and never any unnecessary treatment.",
  },
];

const technology = [
  {
    icon: MicroscopeIcon,
    title: "Microscope-Assisted Dentistry",
    text: "Precision endodontics and restorations under high magnification.",
  },
  {
    icon: LaserIcon,
    title: "Advanced Laser Suite",
    text: "Diode & fractional lasers calibrated for South-Asian skin.",
  },
  {
    icon: ShieldIcon,
    title: "100% Sterilisation",
    text: "Hospital-grade autoclave protocols for every instrument, every time.",
  },
  {
    icon: ToothIcon,
    title: "3D-Guided Implants",
    text: "Digital planning for precise, predictable implant placement.",
  },
  {
    icon: SparkleIcon,
    title: "Digital Smile Design",
    text: "Preview your new smile digitally before any treatment begins.",
  },
  {
    icon: StethoscopeIcon,
    title: "Digital Low-Radiation X-Ray",
    text: "Instant, ultra-low-dose imaging for safer, faster diagnosis.",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <Section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-mesh-soft" />
        <Container size="narrow" className="text-center">
          <Reveal>
            <Badge tone="clinic">Our Story</Badge>
          </Reveal>
          <Reveal delay={80}>
            <h1 className="mt-5 font-display text-4xl font-bold leading-tight text-ink sm:text-5xl lg:text-6xl">
              Where expertise meets{" "}
              <span className="text-gradient-clinic">genuine care</span>
            </h1>
          </Reveal>
          <Reveal delay={160}>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-ink-soft">
              Smile District began with a simple belief: dental and aesthetic
              care should feel calm, transparent and world-class — never clinical
              or intimidating. Since {site.foundedYear}, we&apos;ve grown into
              Bahria Town&apos;s most-trusted clinic, holding a perfect 5.0-star
              rating across {site.reviewCount}+ reviews.
            </p>
          </Reveal>
        </Container>
      </Section>

      {/* Story timeline */}
      <Section muted>
        <Container size="wide">
          <SectionHeading
            eyebrow="Our Journey"
            title="From a single chair to a 5-star destination"
          />
          <div className="mt-16">
            <Timeline items={milestones} />
          </div>
        </Container>
      </Section>

      {/* Mission / Vision / Values */}
      <Section>
        <Container size="wide">
          <div className="grid gap-6 md:grid-cols-3">
            {values.map((v, i) => {
              const Icon = v.icon;
              return (
                <Reveal key={v.title} delay={i * 100}>
                  <div className="h-full rounded-3xl border border-clinic-100 bg-white/50 p-7">
                    <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-clinic-50 text-clinic-600">
                      <Icon size={24} />
                    </div>
                    <h3 className="text-lg font-semibold">{v.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                      {v.text}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </Container>
      </Section>

      {/* Team */}
      <Section muted>
        <Container size="wide">
          <SectionHeading
            eyebrow="Meet The Specialists"
            title="The people behind your smile"
            intro="Qualified, experienced and genuinely warm. Hover over a card to say hello."
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {team.map((m, i) => (
              <Reveal key={m.name} delay={i * 90}>
                <TeamCard member={m} />
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      {/* Technology */}
      <Section>
        <Container size="wide">
          <SectionHeading
            eyebrow="Technology & Standards"
            title="Premium tools, premium care"
            intro="We invest in the best technology so your treatment is faster, safer and more precise."
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {technology.map((t, i) => {
              const Icon = t.icon;
              return (
                <Reveal key={t.title} delay={(i % 3) * 90}>
                  <div className="flex h-full gap-4 rounded-3xl bg-white p-6 shadow-card ring-1 ring-clinic-100/60">
                    <div className="shrink-0">
                      <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-clinic-50 text-clinic-600">
                        <Icon width={24} />
                      </div>
                    </div>
                    <div>
                      <h3 className="text-base font-semibold">{t.title}</h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">
                        {t.text}
                      </p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </Container>
      </Section>

      {/* CTA */}
      <Section muted>
        <Container size="narrow" className="text-center">
          <Reveal>
            <h2 className="font-display text-3xl font-bold sm:text-4xl">
              Come and see for yourself
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-ink-soft">
              We&apos;d love to welcome you to Smile District. Book a visit and
              experience the difference for yourself.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Button
                href={whatsappLink(
                  "Hi! I'd like to book a visit to Smile District."
                )}
                variant="whatsapp"
                size="lg"
              >
                <MessageCircle size={20} />
                Book on WhatsApp
              </Button>
              <Button href={phoneLink()} external variant="outline" size="lg">
                <Phone size={18} />
                <span className="tabular">{formatPhone()}</span>
              </Button>
            </div>
          </Reveal>
        </Container>
      </Section>
    </>
  );
}
