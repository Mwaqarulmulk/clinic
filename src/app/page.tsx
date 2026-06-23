import {
  ShieldCheck,
  Sparkles,
  Baby,
  ArrowRight,
  Phone,
  MessageCircle,
  Star,
  CheckCircle2,
} from "lucide-react";
import Image from "next/image";
import { Container, Section, SectionHeading } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Reveal } from "@/components/ui/Reveal";
import { Counter } from "@/components/ui/Counter";
import { StarRating } from "@/components/ui/StarRating";
import { BeforeAfterSlider } from "@/components/ui/BeforeAfterSlider";
import { Aurora } from "@/components/ui/Aurora";
import { Magnetic } from "@/components/ui/Magnetic";
import { Parallax } from "@/components/ui/Parallax";
import { RevealMotion } from "@/components/ui/Motion";
import {
  ToothIcon,
  SparkleIcon,
  BabyIcon,
  ShieldIcon,
  StethoscopeIcon,
  HeartPulseIcon,
  LaserIcon,
  MicroscopeIcon,
} from "@/components/ui/BrandIcons";
import { Hero3D } from "@/components/3d/Hero3D";
import { ReviewsMarquee } from "@/components/sections/ReviewsMarquee";
import { site } from "@/lib/constants";
import { stats, whyChooseUs } from "@/lib/pricing";
import { galleryItems } from "@/lib/gallery";
import { team } from "@/lib/team";
import { images, teamImageFor } from "@/lib/images";
import { whatsappLink, phoneLink, formatPhone } from "@/lib/utils";
import { pageMeta } from "@/lib/metadata";

export const metadata = pageMeta({
  description: site.description,
  path: "/",
});

const serviceCards = [
  {
    icon: ToothIcon,
    title: "Dental Care",
    desc: "From routine checkups to full smile makeovers, veneers and implants — pain-free modern dentistry.",
    href: "/services/dental",
    accent: "clinic",
    points: ["Veneers & Smile Design", "Implants", "Root Canals"],
  },
  {
    icon: SparkleIcon,
    title: "Aesthetic Services",
    desc: "HydraFacials, Botox, fillers, PRP and laser — natural-looking results from qualified practitioners.",
    href: "/services/aesthetic",
    accent: "blush",
    points: ["HydraFacial", "Botox & Fillers", "Laser"],
  },
  {
    icon: BabyIcon,
    title: "Kids' Dentistry",
    desc: "A warm, playful environment that builds positive dental habits for life.",
    href: "/services/dental#pediatric",
    accent: "gold",
    points: ["Gentle & anxiety-free", "Sealants & fluoride"],
  },
];

const showcase = galleryItems.slice(0, 3);

export default function HomePage() {
  return (
    <>
      {/* ============ HERO ============ */}
      <section className="relative isolate overflow-hidden">
        {/* Animated aurora background (mouse-tracking) */}
        <Aurora variant="clinic" />
        <div className="absolute inset-0 -z-20 bg-mesh-soft" />

        {/* 3D canvas (lazy, behind content) */}
        <Hero3D
          fallback={
            <div className="absolute left-1/2 top-1/2 h-[34rem] w-[34rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-br from-clinic-300/40 via-clinic-200/20 to-gold-200/30 blur-2xl" />
          }
        />

        <Container className="relative grid min-h-[88vh] grid-cols-1 items-center gap-10 py-16 lg:grid-cols-[1.3fr_1fr] lg:py-24">
          <div className="max-w-2xl">
            <Reveal>
              <span className="eyebrow">
                <Star size={12} className="fill-gold-400 text-gold-400" />
                5.0 · Bahria Town&apos;s #1 Rated Clinic
              </span>
            </Reveal>
            <Reveal delay={80}>
              <h1 className="mt-6 font-display text-5xl font-bold leading-[1.05] tracking-tight text-ink sm:text-6xl lg:text-7xl">
                Your Smile,
                <br />
                <span className="text-gradient-clinic">Our Passion</span>
              </h1>
            </Reveal>
            <Reveal delay={160}>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-soft sm:text-xl">
                World-class dentistry and advanced aesthetics under one roof —
                in the heart of Bahria Town, Lahore. Trusted by{" "}
                <span className="font-semibold text-ink">5,000+ patients</span>{" "}
                with a perfect{" "}
                <span className="font-semibold text-clinic-700">5.0★</span>{" "}
                Google rating.
              </p>
            </Reveal>
            <Reveal delay={240}>
              <div className="mt-9 flex flex-wrap items-center gap-3">
                <Magnetic>
                  <Button
                    href={whatsappLink(
                      "Hi! I'd like to book an appointment at Smile District."
                    )}
                    variant="whatsapp"
                    size="lg"
                  >
                    <MessageCircle size={20} />
                    Book on WhatsApp
                  </Button>
                </Magnetic>
                <Magnetic strength={0.25}>
                  <Button href="/services" variant="outline" size="lg">
                    Explore Services
                    <ArrowRight size={18} />
                  </Button>
                </Magnetic>
              </div>
            </Reveal>
            <Reveal delay={320}>
              <div className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-3 text-sm text-ink-soft">
                <span className="flex items-center gap-2">
                  <StarRating rating={5} size={16} />
                  <span className="font-semibold text-ink">5.0</span>
                  <span className="text-ink-muted">on Google</span>
                </span>
                <span className="h-4 w-px bg-clinic-200" />
                <span className="flex items-center gap-2">
                  <ShieldCheck size={16} className="text-clinic-500" />
                  Modern Facility
                </span>
                <span className="h-4 w-px bg-clinic-200" />
                <span className="flex items-center gap-2">
                  <HeartPulseIcon width={16} className="text-clinic-500" />
                  Expert Team
                </span>
              </div>
            </Reveal>
          </div>

          {/* Right column: real smile image card with parallax float */}
          <RevealMotion delay={300} className="relative hidden lg:block">
            <Parallax offset={28}>
              <div className="relative">
                {/* Glow halo behind the image */}
                <div className="absolute -inset-4 -z-10 rounded-[2.5rem] bg-gradient-to-br from-clinic-300/40 to-gold-200/30 blur-2xl" />
                <div className="overflow-hidden rounded-[2rem] shadow-glow ring-4 ring-white/60">
                  <Image
                    src={images.heroSmile}
                    alt="A patient with a bright, confident smile after treatment at Smile District"
                    width={520}
                    height={640}
                    priority
                    sizes="(max-width: 1024px) 0px, 420px"
                    className="aspect-[4/5] w-full object-cover"
                  />
                </div>
                {/* Floating 5.0 rating badge */}
                <div className="absolute -left-6 top-8 rounded-2xl bg-white/90 p-3 shadow-card backdrop-blur animate-float">
                  <div className="flex items-center gap-2">
                    <StarRating rating={5} size={14} />
                    <span className="text-sm font-bold text-ink">5.0</span>
                  </div>
                  <p className="mt-0.5 text-[11px] text-ink-muted">
                    300+ Google reviews
                  </p>
                </div>
                {/* Floating "happy patients" badge */}
                <div
                  className="absolute -bottom-5 -right-4 rounded-2xl bg-clinic-600 p-4 text-white shadow-glow animate-float"
                  style={{ animationDelay: "-3s" }}
                >
                  <p className="font-display text-2xl font-bold tabular">
                    <Counter to={5000} suffix="+" />
                  </p>
                  <p className="text-[11px] text-cream/80">Happy smiles</p>
                </div>
              </div>
            </Parallax>
          </RevealMotion>
        </Container>

        {/* Soft bottom fade into next section */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent to-cream" />
      </section>

      {/* ============ STATS ============ */}
      <Section className="!py-12">
        <Container size="wide">
          <div className="grid grid-cols-2 gap-6 rounded-3xl bg-clinic-950 p-8 text-cream sm:grid-cols-4 sm:p-10">
            {stats.map((s, i) => {
              const numeric = parseInt(s.value.replace(/[^0-9]/g, ""), 10);
              const suffix = s.value.replace(/[0-9,.]/g, "");
              return (
                <Reveal
                  key={s.label}
                  delay={i * 90}
                  className="text-center sm:text-left"
                >
                  <div className="font-display text-4xl font-bold text-gold-400 sm:text-5xl">
                    {numeric > 0 ? (
                      <Counter to={numeric} suffix={suffix.includes("+") ? "+" : ""} />
                    ) : (
                      s.value
                    )}
                  </div>
                  <p className="mt-2 text-sm text-cream/70">{s.label}</p>
                </Reveal>
              );
            })}
          </div>
        </Container>
      </Section>

      {/* ============ SERVICES OVERVIEW ============ */}
      <Section id="services" muted>
        <Container size="wide">
          <SectionHeading
            eyebrow="What We Do"
            title="Complete care for every smile"
            intro="Dental and aesthetic excellence under one roof — so your whole family is cared for in one calm, premium space."
          />
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {serviceCards.map((s, i) => {
              const Icon = s.icon;
              const accentRing =
                s.accent === "blush"
                  ? "ring-blush-200 group-hover:ring-blush-300"
                  : s.accent === "gold"
                  ? "ring-gold-200 group-hover:ring-gold-300"
                  : "ring-clinic-200 group-hover:ring-clinic-300";
              const accentBg =
                s.accent === "blush"
                  ? "bg-blush-100 text-blush-600"
                  : s.accent === "gold"
                  ? "bg-gold-100 text-gold-700"
                  : "bg-clinic-100 text-clinic-700";
              return (
                <Reveal key={s.title} delay={i * 100}>
                  <Card
                    as="article"
                    interactive
                    className={`group h-full ring-1 ${accentRing}`}
                  >
                    <div
                      className={`mb-5 inline-flex h-14 w-14 items-center justify-center rounded-2xl ${accentBg}`}
                    >
                      <Icon width={28} />
                    </div>
                    <h3 className="text-xl font-semibold">{s.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-ink-soft">
                      {s.desc}
                    </p>
                    <ul className="mt-4 space-y-1.5">
                      {s.points.map((p) => (
                        <li
                          key={p}
                          className="flex items-center gap-2 text-sm text-ink-soft"
                        >
                          <CheckCircle2
                            size={15}
                            className="text-clinic-500"
                          />
                          {p}
                        </li>
                      ))}
                    </ul>
                    <Button
                      href={s.href}
                      variant="ghost"
                      size="sm"
                      className="mt-6 -ml-2"
                    >
                      Learn more
                      <ArrowRight size={16} />
                    </Button>
                  </Card>
                </Reveal>
              );
            })}
          </div>
        </Container>
      </Section>

      {/* ============ WHY CHOOSE US ============ */}
      <Section>
        <Container size="wide">
          <SectionHeading
            eyebrow="Why Smile District"
            title="The clinic Bahria Town trusts most"
            intro="Five-star care isn't an accident. Here's what sets us apart."
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {whyChooseUs.map((w, i) => {
              const icons = [
                Star,
                ShieldIcon,
                SparkleIcon,
                HeartPulseIcon,
                CheckCircle2,
                MessageCircle,
              ];
              const Icon = icons[i % icons.length];
              return (
                <Reveal key={w.title} delay={(i % 3) * 90}>
                  <Card className="h-full">
                    <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-clinic-50 text-clinic-600">
                      <Icon size={22} />
                    </div>
                    <h3 className="text-lg font-semibold">{w.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                      {w.description}
                    </p>
                  </Card>
                </Reveal>
              );
            })}
          </div>
        </Container>
      </Section>

      {/* ============ BEFORE / AFTER ============ */}
      <Section muted>
        <Container size="wide">
          <SectionHeading
            eyebrow="Real Results"
            title="Real smiles, real transformations"
            intro="Drag the sliders to see the difference our treatments make. These are representative results — yours will be tailored to you."
          />
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {showcase.map((item, i) => (
              <Reveal key={item.id} delay={i * 100}>
                <figure>
                  <BeforeAfterSlider
                    before={item.before}
                    after={item.after}
                    className="shadow-card"
                  />
                  <figcaption className="mt-3 text-center">
                    <p className="text-sm font-semibold text-ink">{item.title}</p>
                    <p className="mt-1 text-xs text-ink-muted">
                      {item.description}
                    </p>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Button href="/gallery" variant="outline" size="lg">
              View Full Gallery
              <ArrowRight size={18} />
            </Button>
          </div>
        </Container>
      </Section>

      {/* ============ REVIEWS ============ */}
      <Section className="overflow-hidden">
        <Container size="wide">
          <SectionHeading
            eyebrow="Patient Love"
            title={
              <>
                <span className="text-gradient-clinic">5.0 stars</span> from 300+
                happy patients
              </>
            }
            intro="Don't just take our word for it — here's what our patients say."
          />
        </Container>
        <div className="mt-12">
          <ReviewsMarquee />
        </div>
      </Section>

      {/* ============ TEAM ============ */}
      <Section muted>
        <Container size="wide">
          <SectionHeading
            eyebrow="Meet The Team"
            title="Specialists who genuinely care"
            intro="Qualified, experienced and warm — our team makes every visit reassuring."
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {team.map((m, i) => (
              <Reveal key={m.name} delay={i * 90}>
                <Card interactive className="group h-full overflow-hidden p-0">
                  <div className="relative aspect-[4/5] w-full overflow-hidden">
                    <div
                      className={`absolute inset-0 bg-gradient-to-br ${m.accent[0]} ${m.accent[1]}`}
                      aria-hidden
                    />
                    <Image
                      src={teamImageFor(m.initials)}
                      alt={`${m.name}, ${m.role} at Smile District`}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    {/* Name overlay on hover */}
                    <div className="absolute inset-0 bg-gradient-to-t from-clinic-950/85 via-clinic-950/20 to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 p-4 text-left">
                      <h3 className="text-base font-semibold text-cream">
                        {m.name}
                      </h3>
                      <p className="mt-0.5 text-xs text-cream/80">{m.role}</p>
                    </div>
                  </div>
                </Card>
              </Reveal>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Button href="/about" variant="outline" size="lg">
              Meet the Full Team
              <ArrowRight size={18} />
            </Button>
          </div>
        </Container>
      </Section>

      {/* ============ FINAL CTA ============ */}
      <Section>
        <Container size="wide">
          <Reveal>
            <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-clinic-700 via-clinic-800 to-clinic-950 px-6 py-16 text-center shadow-glow sm:px-12 sm:py-20">
              {/* Real ambiance image as a subtle overlay */}
              <Image
                src={images.ctaBg}
                alt=""
                aria-hidden
                fill
                sizes="100vw"
                className="pointer-events-none object-cover opacity-15 mix-blend-luminosity"
              />
              <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-gold-400/30 blur-3xl animate-float" />
              <div
                className="pointer-events-none absolute -bottom-24 -left-16 h-72 w-72 rounded-full bg-clinic-400/40 blur-3xl animate-float"
                style={{ animationDelay: "-3s" }}
              />
              <div className="relative">
                <Badge tone="gold" className="mb-5">
                  <Sparkles size={13} />
                  Ready when you are
                </Badge>
                <h2 className="font-display text-3xl font-bold text-cream sm:text-4xl lg:text-5xl">
                  Ready for your best smile?
                </h2>
                <p className="mx-auto mt-4 max-w-xl text-base text-cream/75 sm:text-lg">
                  Book your appointment in seconds on WhatsApp — or call us. We
                  can&apos;t wait to welcome you.
                </p>
                <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                  <Magnetic>
                    <Button
                      href={whatsappLink(
                        "Hi! I'd like to book an appointment at Smile District."
                      )}
                      variant="whatsapp"
                      size="lg"
                    >
                      <MessageCircle size={20} />
                      Book on WhatsApp
                    </Button>
                  </Magnetic>
                  <Magnetic strength={0.25}>
                    <Button
                      href={phoneLink()}
                      external
                      size="lg"
                      className="bg-white text-clinic-800 hover:bg-cream"
                    >
                      <Phone size={18} />
                      <span className="tabular">{formatPhone()}</span>
                    </Button>
                  </Magnetic>
                </div>
                <p className="mt-6 text-sm text-cream/60">
                  {site.address.line1}, {site.address.city}
                </p>
              </div>
            </div>
          </Reveal>
        </Container>
      </Section>
    </>
  );
}
