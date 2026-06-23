import { Check, MessageCircle, ShieldCheck, Clock } from "lucide-react";
import { Container, Section, SectionHeading } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Reveal } from "@/components/ui/Reveal";
import {
  packages,
  dentalPricing,
  aestheticPricing,
  type PricingTier,
} from "@/lib/pricing";
import { formatPKR, whatsappLink, cn } from "@/lib/utils";
import { pageMeta } from "@/lib/metadata";

export const metadata = pageMeta({
  title: "Pricing & Packages",
  description:
    "Transparent dental and aesthetic pricing at Smile District — treatments, packages and a monthly Glow Membership. No surprises, just fair value.",
  path: "/pricing",
});

function PriceTable({
  title,
  rows,
  tone,
}: {
  title: string;
  rows: PricingTier[];
  tone: "clinic" | "blush";
}) {
  const accent =
    tone === "blush"
      ? "text-blush-600"
      : "text-clinic-700";
  return (
    <div className="overflow-hidden rounded-3xl bg-white shadow-card ring-1 ring-clinic-100/60">
      <div
        className={cn(
          "px-6 py-5",
          tone === "blush"
            ? "bg-blush-50"
            : "bg-clinic-50"
        )}
      >
        <h3 className={cn("font-display text-xl font-bold", accent)}>{title}</h3>
      </div>
      <ul className="divide-y divide-clinic-50">
        {rows.map((r) => (
          <li
            key={r.treatment}
            className="flex flex-wrap items-center justify-between gap-2 px-6 py-4"
          >
            <div>
              <p className="text-sm font-medium text-ink">{r.treatment}</p>
              {r.duration ? (
                <p className="mt-0.5 flex items-center gap-1 text-xs text-ink-muted">
                  <Clock size={12} />
                  {r.duration}
                </p>
              ) : null}
            </div>
            <div className="text-right">
              <p className="text-sm font-semibold tabular text-ink">
                {r.priceRange ?? formatPKR(r.priceFrom)}
              </p>
              {!r.priceRange ? (
                <p className="text-xs text-ink-muted">onwards</p>
              ) : null}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function PricingPage() {
  return (
    <>
      {/* Hero */}
      <Section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-mesh-soft" />
        <Container size="narrow" className="text-center">
          <Reveal>
            <Badge tone="gold">Transparent Pricing</Badge>
          </Reveal>
          <Reveal delay={80}>
            <h1 className="mt-5 font-display text-4xl font-bold leading-tight text-ink sm:text-5xl lg:text-6xl">
              Fair prices, <span className="text-gradient-gold">no surprises</span>
            </h1>
          </Reveal>
          <Reveal delay={160}>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-ink-soft">
              We believe in honest, upfront pricing. Below are typical starting
              prices — your exact quote is confirmed after a consultation, with
              every cost explained before we begin.
            </p>
          </Reveal>
        </Container>
      </Section>

      {/* Packages */}
      <Section muted>
        <Container size="wide">
          <SectionHeading
            eyebrow="Packages & Membership"
            title="Save more with our packages"
            intro="Bundles and our popular monthly membership make regular care even better value."
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {packages.map((p, i) => (
              <Reveal key={p.name} delay={(i % 4) * 80}>
                <div
                  className={cn(
                    "relative flex h-full flex-col rounded-3xl p-7 shadow-card ring-1 transition-transform duration-300 hover:-translate-y-1.5",
                    p.featured
                      ? "bg-gradient-to-br from-clinic-700 to-clinic-900 text-cream ring-clinic-700"
                      : "bg-white text-ink ring-clinic-100/60"
                  )}
                >
                  {p.badge ? (
                    <span
                      className={cn(
                        "absolute -top-3 left-1/2 -translate-x-1/2 rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wide",
                        p.featured
                          ? "bg-gold-400 text-clinic-900"
                          : "bg-clinic-100 text-clinic-700"
                      )}
                    >
                      {p.badge}
                    </span>
                  ) : null}
                  <p
                    className={cn(
                      "text-xs font-semibold uppercase tracking-wider",
                      p.featured ? "text-clinic-200" : "text-clinic-600"
                    )}
                  >
                    {p.category}
                  </p>
                  <h3 className="mt-1 font-display text-xl font-bold">{p.name}</h3>
                  <p
                    className={cn(
                      "mt-1 text-sm",
                      p.featured ? "text-cream/75" : "text-ink-soft"
                    )}
                  >
                    {p.tagline}
                  </p>
                  <p className="mt-5 font-display text-2xl font-bold tabular">
                    {p.priceLabel}
                  </p>
                  <ul className="mt-5 flex-1 space-y-2.5">
                    {p.features.map((f) => (
                      <li
                        key={f}
                        className={cn(
                          "flex items-start gap-2 text-sm",
                          p.featured ? "text-cream/90" : "text-ink-soft"
                        )}
                      >
                        <Check
                          size={16}
                          className={cn(
                            "mt-0.5 shrink-0",
                            p.featured ? "text-gold-400" : "text-clinic-500"
                          )}
                        />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <Button
                    href={whatsappLink(
                      `Hi! I'm interested in the ${p.name} package.`
                    )}
                    variant={p.featured ? "whatsapp" : "outline"}
                    size="sm"
                    className="mt-6 w-full"
                  >
                    <MessageCircle size={16} />
                    Enquire
                  </Button>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      {/* Price tables */}
      <Section>
        <Container size="wide">
          <SectionHeading
            eyebrow="Treatment Prices"
            title="Detailed price list"
            intro="Starting prices for individual treatments. Final pricing depends on your specific needs."
          />
          <div className="mt-14 grid gap-6 lg:grid-cols-2">
            <Reveal>
              <PriceTable title="Dental Treatments" rows={dentalPricing} tone="clinic" />
            </Reveal>
            <Reveal delay={100}>
              <PriceTable
                title="Aesthetic Treatments"
                rows={aestheticPricing}
                tone="blush"
              />
            </Reveal>
          </div>

          <Reveal>
            <div className="mt-10 flex items-start gap-3 rounded-2xl bg-clinic-50 p-6 text-sm text-ink-soft">
              <ShieldCheck size={22} className="mt-0.5 shrink-0 text-clinic-600" />
              <p>
                <span className="font-semibold text-ink">
                  All prices are inclusive of standard materials.
                </span>{" "}
                Premium material upgrades, complex cases and full smile makeovers
                are quoted individually after consultation. We accept cash, card
                and bank transfer — with instalment plans available for larger
                treatments.
              </p>
            </div>
          </Reveal>
        </Container>
      </Section>

      {/* CTA */}
      <Section muted>
        <Container size="narrow" className="text-center">
          <Reveal>
            <h2 className="font-display text-3xl font-bold sm:text-4xl">
              Need a custom quote?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-ink-soft">
              Send us a message on WhatsApp with what you&apos;re looking for and
              we&apos;ll give you a clear, honest estimate.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Button
                href={whatsappLink(
                  "Hi! I'd like a price estimate for a treatment."
                )}
                variant="whatsapp"
                size="lg"
              >
                <MessageCircle size={20} />
                Get a Quote
              </Button>
              <Button href="/contact" variant="outline" size="lg">
                Contact Us
              </Button>
            </div>
          </Reveal>
        </Container>
      </Section>
    </>
  );
}
