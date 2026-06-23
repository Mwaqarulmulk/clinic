import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowLeft,
  Clock,
  Calendar,
  Check,
  Lightbulb,
  MessageCircle,
  ArrowRight,
} from "lucide-react";
import { Container, Section } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Reveal } from "@/components/ui/Reveal";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { blogPosts, getPost, type BlogPost } from "@/lib/blog";
import { team } from "@/lib/team";
import { site } from "@/lib/constants";
import { whatsappLink } from "@/lib/utils";
import { pageMeta } from "@/lib/metadata";

export function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const post = getPost(params.slug);
  if (!post) return {};
  return pageMeta({
    title: post.title,
    description: post.excerpt,
    path: `/blog/${post.slug}`,
  });
}

function ContentBlock({
  block,
}: {
  block: BlogPost["content"][number];
}) {
  switch (block.type) {
    case "h2":
      return (
        <h2 className="mt-10 font-display text-2xl font-bold text-ink sm:text-3xl">
          {block.text}
        </h2>
      );
    case "p":
      return (
        <p className="mt-4 text-lg leading-relaxed text-ink-soft">
          {block.text}
        </p>
      );
    case "ul":
      return (
        <ul className="mt-4 space-y-2.5">
          {block.items?.map((item) => (
            <li
              key={item}
              className="flex items-start gap-3 text-lg leading-relaxed text-ink-soft"
            >
              <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-clinic-100 text-clinic-700">
                <Check size={13} strokeWidth={3} />
              </span>
              {item}
            </li>
          ))}
        </ul>
      );
    case "tip":
      return (
        <aside className="mt-8 flex items-start gap-4 rounded-2xl border border-gold-200 bg-gold-50 p-5">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gold-400 text-clinic-900">
            <Lightbulb size={20} />
          </span>
          <div>
            <p className="text-sm font-bold uppercase tracking-wide text-gold-700">
              Pro Tip
            </p>
            <p className="mt-1 text-base leading-relaxed text-ink-soft">
              {block.text}
            </p>
          </div>
        </aside>
      );
    default:
      return null;
  }
}

export default function BlogArticlePage({
  params,
}: {
  params: { slug: string };
}) {
  const post = getPost(params.slug);
  if (!post) notFound();

  const related = blogPosts.filter((p) => p.slug !== post.slug).slice(0, 3);
  const author =
    team.find((m) => m.name === post.author) ??
    ({
      name: post.author,
      initials: post.author
        .split(" ")
        .map((n) => n[0])
        .join("")
        .slice(0, 2),
      role: site.name,
      accent: ["from-clinic-500", "to-clinic-700"],
      bio: "",
      qualifications: "",
      specialty: "",
      highlights: [],
    } as const);

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    dateModified: post.date,
    author: { "@type": "Person", name: post.author },
    publisher: {
      "@type": "Organization",
      name: site.legalName,
      url: site.url,
    },
    mainEntityOfPage: `${site.url}/blog/${post.slug}`,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />

      <article>
        {/* Hero */}
        <Section className="relative overflow-hidden !pb-10">
          <div className="absolute inset-0 -z-10 bg-mesh-soft" />
          <Container size="narrow">
            <Reveal>
              <Breadcrumbs
                items={[
                  { label: "Blog", href: "/blog" },
                  { label: post.title },
                ]}
              />
              <Link
                href="/blog"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-clinic-700 hover:text-clinic-900"
              >
                <ArrowLeft size={16} />
                All articles
              </Link>
            </Reveal>
            <Reveal delay={60}>
              <div className="mt-6 flex items-center gap-3 text-xs text-ink-muted">
                <Badge tone="clinic">{post.category}</Badge>
                <span className="flex items-center gap-1">
                  <Calendar size={12} />
                  {post.date}
                </span>
                <span className="flex items-center gap-1">
                  <Clock size={12} />
                  {post.readTime}
                </span>
              </div>
            </Reveal>
            <Reveal delay={120}>
              <h1 className="mt-4 font-display text-3xl font-bold leading-tight text-ink sm:text-4xl lg:text-5xl">
                {post.title}
              </h1>
            </Reveal>
            <Reveal delay={180}>
              <p className="mt-5 text-xl leading-relaxed text-ink-soft">
                {post.excerpt}
              </p>
            </Reveal>
          </Container>
        </Section>

        {/* Image banner */}
        <Container size="narrow">
          <div className="relative aspect-[21/9] w-full overflow-hidden rounded-3xl shadow-card">
            <div
              className="absolute inset-0"
              style={{
                background: `linear-gradient(135deg, ${post.gradient[0]}, ${post.gradient[1]})`,
              }}
              aria-hidden
            />
            <Image
              src={post.image}
              alt={post.title}
              fill
              priority
              sizes="(max-width: 768px) 100vw, 768px"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-clinic-950/40 to-transparent" />
            <span className="absolute bottom-6 right-8 text-6xl opacity-90 drop-shadow">
              {post.emoji}
            </span>
          </div>
        </Container>

        {/* Body */}
        <Section className="!pt-12">
          <Container size="narrow">
            <div className="lg:grid lg:grid-cols-[1fr_220px] lg:gap-12">
              {/* Article content */}
              <div className="max-w-none">
                {post.content.map((block, i) => (
                  <ContentBlock key={i} block={block} />
                ))}

                {/* CTA */}
                <div className="mt-12 rounded-3xl bg-gradient-to-br from-clinic-700 to-clinic-900 p-8 text-center text-cream shadow-glow">
                  <h2 className="font-display text-2xl font-bold text-cream">
                    Ready to take the next step?
                  </h2>
                  <p className="mx-auto mt-3 max-w-md text-cream/75">
                    Book a consultation and we&apos;ll personalise a plan for you.
                  </p>
                  <div className="mt-6 flex justify-center">
                    <Button
                      href={whatsappLink(
                        `Hi! I just read "${post.title}" and would like to book.`
                      )}
                      variant="whatsapp"
                      size="lg"
                    >
                      <MessageCircle size={20} />
                      Book on WhatsApp
                    </Button>
                  </div>
                </div>
              </div>

              {/* Author card (sidebar) */}
              <aside className="mt-10 lg:mt-0">
                <div className="sticky top-28 rounded-3xl bg-white p-6 shadow-card ring-1 ring-clinic-100/60">
                  <p className="text-xs font-bold uppercase tracking-wider text-ink-muted">
                    Written by
                  </p>
                  <div className="mt-3 flex items-center gap-3">
                    <div
                      className={`flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br ${author.accent[0]} ${author.accent[1]} font-display text-sm font-bold text-white`}
                      aria-hidden
                    >
                      {author.initials}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-ink">
                        {author.name}
                      </p>
                      <p className="text-xs text-clinic-700">{author.role}</p>
                    </div>
                  </div>
                  <div className="mt-6 divider-gradient" />
                  <p className="mt-4 text-xs font-bold uppercase tracking-wider text-ink-muted">
                    Share
                  </p>
                  <div className="mt-3 flex gap-2">
                    <a
                      href={`https://wa.me/?text=${encodeURIComponent(
                        `${post.title} — ${site.url}/blog/${post.slug}`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-10 items-center gap-1.5 rounded-full bg-[#25D366]/10 px-3 text-xs font-semibold text-[#1aa34f] transition-colors hover:bg-[#25D366]/20"
                    >
                      WhatsApp
                    </a>
                    <a
                      href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
                        `${site.url}/blog/${post.slug}`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-10 items-center gap-1.5 rounded-full bg-clinic-50 px-3 text-xs font-semibold text-clinic-700 transition-colors hover:bg-clinic-100"
                    >
                      Facebook
                    </a>
                  </div>
                </div>
              </aside>
            </div>
          </Container>
        </Section>

        {/* Related */}
        <Section muted>
          <Container size="wide">
            <h2 className="font-display text-2xl font-bold sm:text-3xl">
              Keep reading
            </h2>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((p) => (
                <Link
                  key={p.slug}
                  href={`/blog/${p.slug}`}
                  className="group flex flex-col overflow-hidden rounded-3xl bg-white shadow-card ring-1 ring-clinic-100/60 transition-all hover:-translate-y-1.5 hover:shadow-glow"
                >
                  <div className="relative aspect-[16/9] w-full overflow-hidden">
                    <div
                      className="absolute inset-0"
                      style={{
                        background: `linear-gradient(135deg, ${p.gradient[0]}, ${p.gradient[1]})`,
                      }}
                      aria-hidden
                    />
                    <Image
                      src={p.image}
                      alt={p.title}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-clinic-950/30 to-transparent" />
                    <span className="absolute bottom-3 right-4 text-3xl opacity-90 drop-shadow">
                      {p.emoji}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <Badge tone="neutral" className="self-start">
                      {p.category}
                    </Badge>
                    <h3 className="mt-3 font-display text-base font-semibold leading-snug text-ink group-hover:text-clinic-700">
                      {p.title}
                    </h3>
                    <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-clinic-700">
                      Read
                      <ArrowRight size={14} />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </Container>
        </Section>
      </article>
    </>
  );
}
