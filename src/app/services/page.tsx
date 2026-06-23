import { ArrowRight, MessageCircle } from "lucide-react";
import { Container, Section, SectionHeading } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Reveal } from "@/components/ui/Reveal";
import { ToothIcon, SparkleIcon } from "@/components/ui/BrandIcons";
import { dentalServices, aestheticServices } from "@/lib/services";
import { whatsappLink } from "@/lib/utils";
import { pageMeta } from "@/lib/metadata";

export const metadata = pageMeta({
  title: "Services",
  description:
    "Complete dental and aesthetic services at Smile District — from checkups and veneers to HydraFacials, Botox and laser treatments in Bahria Town, Lahore.",
  path: "/services",
});

export default function ServicesHubPage() {
  return (
    <>
      <Section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-mesh-soft" />
        <Container size="narrow" className="text-center">
          <Reveal>
            <Badge tone="clinic">Our Services</Badge>
          </Reveal>
          <Reveal delay={80}>
            <h1 className="mt-5 font-display text-4xl font-bold leading-tight text-ink sm:text-5xl lg:text-6xl">
              Dental & aesthetic care,{" "}
              <span className="text-gradient-clinic">all in one place</span>
            </h1>
          </Reveal>
          <Reveal delay={160}>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-ink-soft">
              From a routine checkup to a complete smile makeover, from a
              refreshing facial to advanced anti-ageing — everything your family
              needs, delivered by specialists who care.
            </p>
          </Reveal>
        </Container>
      </Section>

      {/* Two big feature panels */}
      <Section muted>
        <Container size="wide">
          <div className="grid gap-6 lg:grid-cols-2">
            {/* DENTAL */}
            <Reveal>
              <div className="group relative h-full overflow-hidden rounded-[2rem] bg-gradient-to-br from-clinic-600 via-clinic-700 to-clinic-800 p-8 text-cream shadow-glow sm:p-10">
                <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-clinic-400/30 blur-3xl" />
                <div className="relative">
                  <div className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-white/15 text-cream backdrop-blur">
                    <ToothIcon width={34} />
                  </div>
                  <h2 className="mt-6 font-display text-3xl font-bold text-cream">
                    Dental Services
                  </h2>
                  <p className="mt-3 max-w-md text-cream/80">
                    Modern, pain-free dentistry — from checkups and cleanings to
                    veneers, implants and root canals.
                  </p>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {dentalServices.slice(0, 5).map((s) => (
                      <span
                        key={s.slug}
                        className="rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-cream/90 backdrop-blur"
                      >
                        {s.name}
                      </span>
                    ))}
                    <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-cream/90 backdrop-blur">
                      +{dentalServices.length - 5} more
                    </span>
                  </div>
                  <Button
                    href="/services/dental"
                    size="lg"
                    className="mt-8 bg-white text-clinic-800 hover:bg-cream"
                  >
                    Explore Dental
                    <ArrowRight size={18} />
                  </Button>
                </div>
              </div>
            </Reveal>

            {/* AESTHETIC */}
            <Reveal delay={120}>
              <div className="group relative h-full overflow-hidden rounded-[2rem] bg-gradient-to-br from-blush-500 via-blush-600 to-blush-700 p-8 text-cream shadow-soft sm:p-10">
                <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-blush-300/40 blur-3xl" />
                <div className="relative">
                  <div className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-white/15 text-cream backdrop-blur">
                    <SparkleIcon width={34} />
                  </div>
                  <h2 className="mt-6 font-display text-3xl font-bold text-cream">
                    Aesthetic Services
                  </h2>
                  <p className="mt-3 max-w-md text-cream/80">
                    Natural-looking skin and anti-ageing treatments — HydraFacials,
                    Botox, fillers, PRP and advanced laser.
                  </p>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {aestheticServices.slice(0, 5).map((s) => (
                      <span
                        key={s.slug}
                        className="rounded-full bg-white/15 px-3 py-1 text-xs font-medium text-cream/90 backdrop-blur"
                      >
                        {s.name}
                      </span>
                    ))}
                    <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-medium text-cream/90 backdrop-blur">
                      +{aestheticServices.length - 5} more
                    </span>
                  </div>
                  <Button
                    href="/services/aesthetic"
                    size="lg"
                    className="mt-8 bg-white text-blush-700 hover:bg-cream"
                  >
                    Explore Aesthetics
                    <ArrowRight size={18} />
                  </Button>
                </div>
              </div>
            </Reveal>
          </div>

          <Reveal>
            <div className="mt-10 text-center">
              <Button
                href={whatsappLink(
                  "Hi! I'm not sure which treatment I need. Could you advise me?"
                )}
                variant="whatsapp"
                size="lg"
              >
                <MessageCircle size={20} />
                Not sure? Ask us on WhatsApp
              </Button>
            </div>
          </Reveal>
        </Container>
      </Section>
    </>
  );
}
