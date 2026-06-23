import { MessageCircle } from "lucide-react";
import Image from "next/image";
import { Container, Section, SectionHeading } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Reveal } from "@/components/ui/Reveal";
import { GalleryGrid } from "@/components/sections/GalleryGrid";
import { Parallax } from "@/components/ui/Parallax";
import { images } from "@/lib/images";
import { whatsappLink } from "@/lib/utils";
import { pageMeta } from "@/lib/metadata";

export const metadata = pageMeta({
  title: "Gallery — Before & After Results",
  description:
    "See real before-and-after results from Smile District — veneers, whitening, smile makeovers and aesthetic treatments. Drag the sliders to compare.",
  path: "/gallery",
});

export default function GalleryPage() {
  return (
    <>
      {/* Hero */}
      <Section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-mesh-soft" />
        <Container size="narrow" className="text-center">
          <Reveal>
            <Badge tone="clinic">Results Gallery</Badge>
          </Reveal>
          <Reveal delay={80}>
            <h1 className="mt-5 font-display text-4xl font-bold leading-tight text-ink sm:text-5xl lg:text-6xl">
              Real results, <span className="text-gradient-clinic">real smiles</span>
            </h1>
          </Reveal>
          <Reveal delay={160}>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-ink-soft">
              Drag any slider to reveal the transformation. These are
              representative results — your treatment plan will be tailored
              entirely to you.
            </p>
          </Reveal>
        </Container>
      </Section>

      {/* Before / After grid */}
      <Section muted>
        <Container size="wide">
          <GalleryGrid />
        </Container>
      </Section>

      {/* Clinic tour */}
      <Section>
        <Container size="wide">
          <SectionHeading
            eyebrow="Take a Look Around"
            title="A space designed to calm"
            intro="Every detail of our clinic is built for your comfort — clean, modern and welcoming."
          />
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {images.clinic.map((scene, i) => (
              <Reveal key={scene.label} delay={(i % 3) * 80}>
                <figure className="group relative overflow-hidden rounded-2xl shadow-card ring-1 ring-clinic-100/60">
                  <div className="relative aspect-[4/3] w-full overflow-hidden">
                    <Image
                      src={scene.src}
                      alt={`${scene.label} at Smile District clinic`}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-clinic-950/80 via-clinic-950/30 to-transparent p-4">
                    <span className="text-sm font-semibold text-cream">
                      {scene.label}
                    </span>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
          {/* Parallax accent — a single wide hero shot of the clinic */}
          <div className="mt-10">
            <Parallax offset={40}>
              <figure className="relative overflow-hidden rounded-3xl shadow-glow ring-1 ring-clinic-100/60">
                <div className="relative aspect-[21/9] w-full">
                  <Image
                    src={images.clinic[1].src}
                    alt="Inside a Smile District treatment room"
                    fill
                    sizes="100vw"
                    className="object-cover"
                  />
                </div>
                <figcaption className="absolute inset-0 flex items-end bg-gradient-to-t from-clinic-950/70 to-transparent p-8">
                  <p className="max-w-md font-display text-xl font-semibold text-cream">
                    A calm, modern space designed around your comfort
                  </p>
                </figcaption>
              </figure>
            </Parallax>
          </div>
        </Container>
      </Section>

      {/* CTA */}
      <Section muted>
        <Container size="narrow" className="text-center">
          <Reveal>
            <h2 className="font-display text-3xl font-bold sm:text-4xl">
              Want results like these?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-ink-soft">
              Book a consultation and we&apos;ll create a personalised plan for
              your smile or skin goals.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Button
                href={whatsappLink(
                  "Hi! I saw your gallery and would like to book a consultation."
                )}
                variant="whatsapp"
                size="lg"
              >
                <MessageCircle size={20} />
                Book on WhatsApp
              </Button>
              <Button href="/services" variant="outline" size="lg">
                Browse Services
              </Button>
            </div>
          </Reveal>
        </Container>
      </Section>
    </>
  );
}
