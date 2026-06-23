import { Clock, ArrowRight } from "lucide-react";
import Image from "next/image";
import { Container, Section, SectionHeading } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Reveal } from "@/components/ui/Reveal";
import { BlogList } from "@/components/sections/BlogList";
import { blogPosts } from "@/lib/blog";
import { whatsappLink } from "@/lib/utils";
import { pageMeta } from "@/lib/metadata";

export const metadata = pageMeta({
  title: "Oral Health & Aesthetic Blog",
  description:
    "Expert guides on dental care, aesthetic treatments, kids' dentistry and clinic news from the Smile District team in Bahria Town, Lahore.",
  path: "/blog",
});

export default function BlogPage() {
  const [featured, ...rest] = blogPosts;

  return (
    <>
      {/* Hero */}
      <Section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-mesh-soft" />
        <Container size="narrow" className="text-center">
          <Reveal>
            <Badge tone="clinic">The Journal</Badge>
          </Reveal>
          <Reveal delay={80}>
            <h1 className="mt-5 font-display text-4xl font-bold leading-tight text-ink sm:text-5xl lg:text-6xl">
              Tips, guides & <span className="text-gradient-clinic">expertise</span>
            </h1>
          </Reveal>
          <Reveal delay={160}>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-ink-soft">
              Honest, evidence-based advice from our dental and aesthetic
              specialists — to help you make confident decisions about your care.
            </p>
          </Reveal>
        </Container>
      </Section>

      {/* Featured post */}
      <Section className="!pt-4">
        <Container size="wide">
          <Reveal>
            <a
              href={`/blog/${featured.slug}`}
              className="group grid overflow-hidden rounded-[2rem] bg-white shadow-card ring-1 ring-clinic-100/60 transition-shadow hover:shadow-glow lg:grid-cols-2"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden lg:aspect-auto">
                <div
                  className="absolute inset-0"
                  style={{
                    background: `linear-gradient(135deg, ${featured.gradient[0]}, ${featured.gradient[1]})`,
                  }}
                  aria-hidden
                />
                <Image
                  src={featured.image}
                  alt={featured.title}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-clinic-950/30 to-transparent" />
                <span className="absolute left-5 top-5">
                  <Badge tone="gold">Featured</Badge>
                </span>
                <span className="absolute bottom-5 right-5 text-5xl opacity-90 drop-shadow">
                  {featured.emoji}
                </span>
              </div>
              <div className="flex flex-col justify-center p-8 sm:p-10">
                <div className="flex items-center gap-3 text-xs text-ink-muted">
                  <Badge tone="neutral">{featured.category}</Badge>
                  <span className="flex items-center gap-1">
                    <Clock size={12} />
                    {featured.readTime}
                  </span>
                </div>
                <h2 className="mt-4 font-display text-2xl font-bold leading-snug text-ink group-hover:text-clinic-700 sm:text-3xl">
                  {featured.title}
                </h2>
                <p className="mt-3 text-ink-soft">{featured.excerpt}</p>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-clinic-700">
                  Read article
                  <ArrowRight
                    size={16}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </span>
              </div>
            </a>
          </Reveal>
        </Container>
      </Section>

      {/* All posts with search + filter */}
      <Section className="!pt-4">
        <Container size="wide">
          <SectionHeading
            eyebrow="All Articles"
            title="Browse every guide"
            align="left"
          />
          <div className="mt-8">
            <BlogList />
          </div>
        </Container>
      </Section>

      {/* CTA */}
      <Section muted>
        <Container size="narrow" className="text-center">
          <Reveal>
            <h2 className="font-display text-3xl font-bold sm:text-4xl">
              Have a question we haven&apos;t answered?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-ink-soft">
              Message us on WhatsApp and one of our specialists will be happy to
              help.
            </p>
            <div className="mt-8 flex justify-center">
              <Button
                href={whatsappLink(
                  "Hi! I have a question about dental or aesthetic care."
                )}
                variant="whatsapp"
                size="lg"
              >
                Ask on WhatsApp
              </Button>
            </div>
          </Reveal>
        </Container>
      </Section>
    </>
  );
}
