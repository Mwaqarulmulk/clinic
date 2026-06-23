import {
  MessageCircle,
  Phone,
  MapPin,
  Mail,
  Clock,
  AlertCircle,
  Navigation,
  Instagram,
  Facebook,
} from "lucide-react";
import { Container, Section, SectionHeading } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Reveal } from "@/components/ui/Reveal";
import { ContactForm } from "@/components/sections/ContactForm";
import { site } from "@/lib/constants";
import { whatsappLink, phoneLink, formatPhone } from "@/lib/utils";
import { pageMeta } from "@/lib/metadata";

export const metadata = pageMeta({
  title: "Contact & Appointments",
  description:
    "Book your appointment at Smile District in Bahria Town, Lahore. Reach us on WhatsApp, phone or our contact form. Find our address, hours and map.",
  path: "/contact",
});

const mapsEmbed = `https://www.google.com/maps?q=${site.address.mapsQuery}&output=embed`;
const mapsDirections = `https://www.google.com/maps/dir/?api=1&destination=${site.address.mapsQuery}`;

export default function ContactPage() {
  return (
    <>
      {/* Hero */}
      <Section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-mesh-soft" />
        <Container size="narrow" className="text-center">
          <Reveal>
            <Badge tone="whatsapp">We&apos;d Love to Hear From You</Badge>
          </Reveal>
          <Reveal delay={80}>
            <h1 className="mt-5 font-display text-4xl font-bold leading-tight text-ink sm:text-5xl lg:text-6xl">
              Book your <span className="text-gradient-clinic">appointment</span>
            </h1>
          </Reveal>
          <Reveal delay={160}>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-ink-soft">
              The fastest way to reach us is WhatsApp — we usually reply within
              minutes during opening hours. You can also call us or send a
              message below.
            </p>
          </Reveal>
        </Container>
      </Section>

      {/* Main two-column */}
      <Section className="!pt-4">
        <Container size="wide">
          <div className="grid gap-8 lg:grid-cols-2">
            {/* Form */}
            <Reveal>
              <div>
                <h2 className="font-display text-2xl font-bold">
                  Send us a message
                </h2>
                <p className="mt-2 text-sm text-ink-soft">
                  Fill in the form and our team will get back to you shortly.
                </p>
                <div className="mt-6">
                  <ContactForm />
                </div>
              </div>
            </Reveal>

            {/* Contact info cards */}
            <Reveal delay={120}>
              <div className="flex flex-col gap-5">
                {/* WhatsApp — primary */}
                <div className="rounded-3xl bg-gradient-to-br from-[#1aa34f] to-[#138b40] p-7 text-white shadow-soft">
                  <div className="flex items-center gap-3">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/20 backdrop-blur">
                      <MessageCircle size={24} />
                    </span>
                    <div>
                      <h3 className="font-display text-lg font-bold">
                        Chat on WhatsApp
                      </h3>
                      <p className="text-sm text-white/80">
                        Fastest response · usually minutes
                      </p>
                    </div>
                  </div>
                  <Button
                    href={whatsappLink(
                      "Hi! I'd like to book an appointment at Smile District."
                    )}
                    size="lg"
                    className="mt-5 w-full bg-white text-[#1aa34f] hover:bg-cream"
                  >
                    <MessageCircle size={18} />
                    Open WhatsApp
                  </Button>
                </div>

                {/* Quick info grid */}
                <div className="grid gap-5 sm:grid-cols-2">
                  <InfoCard
                    icon={<Phone size={20} />}
                    title="Call us"
                  >
                    <a
                      href={phoneLink()}
                      className="link-underline tabular font-medium text-ink hover:text-clinic-700"
                    >
                      {formatPhone()}
                    </a>
                  </InfoCard>
                  <InfoCard
                    icon={<Mail size={20} />}
                    title="Email"
                  >
                    <a
                      href={`mailto:${site.email}`}
                      className="link-underline text-sm text-ink hover:text-clinic-700"
                    >
                      {site.email}
                    </a>
                  </InfoCard>
                </div>

                {/* Address */}
                <InfoCard icon={<MapPin size={20} />} title="Visit us">
                  <p className="text-sm leading-relaxed text-ink-soft">
                    {site.address.line1}
                    <br />
                    {site.address.line2}, {site.address.city}
                  </p>
                  <Button
                    href={mapsDirections}
                    external
                    variant="ghost"
                    size="sm"
                    className="mt-3 -ml-2"
                  >
                    <Navigation size={15} />
                    Get directions
                  </Button>
                </InfoCard>

                {/* Hours */}
                <InfoCard icon={<Clock size={20} />} title="Opening hours">
                  <ul className="space-y-1.5">
                    {site.hours.map((h) => (
                      <li
                        key={h.day}
                        className="flex items-center justify-between text-sm"
                      >
                        <span className="text-ink-soft">{h.day}</span>
                        <span className="font-medium tabular text-ink">
                          {h.time}
                        </span>
                      </li>
                    ))}
                  </ul>
                </InfoCard>

                {/* Social */}
                <div className="flex items-center gap-3">
                  <span className="text-sm font-medium text-ink-soft">
                    Follow us:
                  </span>
                  <a
                    href={site.social.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white text-clinic-600 shadow-soft ring-1 ring-clinic-100 transition-colors hover:bg-clinic-50"
                  >
                    <Instagram size={18} />
                  </a>
                  <a
                    href={site.social.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Facebook"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white text-clinic-600 shadow-soft ring-1 ring-clinic-100 transition-colors hover:bg-clinic-50"
                  >
                    <Facebook size={18} />
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* Emergency note */}
      <Section className="!pt-0">
        <Container size="wide">
          <Reveal>
            <div className="flex items-start gap-4 rounded-2xl border border-gold-200 bg-gold-50 p-6">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gold-400 text-clinic-900">
                <AlertCircle size={22} />
              </span>
              <div>
                <h3 className="font-semibold text-ink">Dental emergency?</h3>
                <p className="mt-1 text-sm text-ink-soft">
                  For urgent dental emergencies such as severe pain, swelling or
                  trauma, please call us directly at{" "}
                  <a
                    href={phoneLink()}
                    className="font-semibold text-clinic-700 underline tabular"
                  >
                    {formatPhone()}
                  </a>{" "}
                  — we keep slots reserved for same-day emergency care.
                </p>
              </div>
            </div>
          </Reveal>
        </Container>
      </Section>

      {/* Map */}
      <Section muted className="!pt-0">
        <Container size="wide">
          <SectionHeading
            eyebrow="Find Us"
            title="In the heart of Bahria Town"
            intro="Building 89-B, Tulip Block, Sector C — easy to reach with parking nearby."
          />
          <Reveal>
            <div className="mt-10 overflow-hidden rounded-3xl shadow-card ring-1 ring-clinic-100/60">
              <iframe
                title="Smile District location map"
                src={mapsEmbed}
                width="100%"
                height="450"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </Reveal>
        </Container>
      </Section>
    </>
  );
}

function InfoCard({
  icon,
  title,
  children,
}: {
  icon: React.ReactNode;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-3xl bg-white p-6 shadow-card ring-1 ring-clinic-100/60">
      <div className="flex items-center gap-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-clinic-50 text-clinic-600">
          {icon}
        </span>
        <h3 className="font-display text-base font-semibold text-ink">{title}</h3>
      </div>
      <div className="mt-3">{children}</div>
    </div>
  );
}
