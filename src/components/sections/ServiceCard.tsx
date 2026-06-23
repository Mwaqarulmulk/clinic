import { CheckCircle2, MessageCircle } from "lucide-react";
import type { Service } from "@/lib/services";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { cn, formatPKR, whatsappLink } from "@/lib/utils";

/**
 * Detailed service card with anchor id, icon, benefits, price & duration.
 * The accent tone adapts to dental (clinic) vs aesthetic (blush).
 */
export function ServiceCard({
  service,
  accent = "clinic",
}: {
  service: Service;
  accent?: "clinic" | "blush";
}) {
  const Icon = service.icon;
  const tone =
    accent === "blush"
      ? {
          bg: "bg-blush-100 text-blush-600",
          price: "text-blush-600",
          link: "text-blush-600",
        }
      : {
          bg: "bg-clinic-100 text-clinic-700",
          price: "text-clinic-700",
          link: "text-clinic-600",
        };

  const schema = {
    "@context": "https://schema.org",
    "@type": "MedicalProcedure",
    "name": service.name,
    "description": service.description,
    "bodyLocation": service.category === "dental" ? "Mouth" : "Face",
    "offers": service.priceFrom ? {
      "@type": "Offer",
      "price": String(service.priceFrom),
      "priceCurrency": "PKR"
    } : undefined
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <article
        id={service.slug}
        className="flex h-full scroll-mt-28 flex-col rounded-3xl bg-white p-7 shadow-card ring-1 ring-clinic-100/60 transition-shadow hover:shadow-glow"
      >
      <div className="flex items-start justify-between gap-4">
        <div
          className={cn(
            "inline-flex h-14 w-14 items-center justify-center rounded-2xl",
            tone.bg
          )}
        >
          <Icon width={28} />
        </div>
        {service.priceFrom ? (
          <div className="text-right">
            <p className="text-xs text-ink-muted">From</p>
            <p className={cn("font-display text-xl font-bold tabular", tone.price)}>
              {formatPKR(service.priceFrom)}
            </p>
          </div>
        ) : null}
      </div>

      <h3 className="mt-5 text-xl font-semibold text-ink">{service.name}</h3>
      <p className="mt-1 text-sm font-medium text-clinic-700">
        {service.tagline}
      </p>
      <p className="mt-3 text-sm leading-relaxed text-ink-soft">
        {service.description}
      </p>

      <ul className="mt-5 space-y-2">
        {service.benefits.map((b) => (
          <li key={b} className="flex items-start gap-2 text-sm text-ink-soft">
            <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-clinic-500" />
            {b}
          </li>
        ))}
      </ul>

      <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-clinic-100 pt-5">
        {service.duration ? (
          <Badge tone="neutral">{service.duration}</Badge>
        ) : null}
        {service.priceRange ? (
          <Badge tone="neutral" className="tabular">
            {service.priceRange}
          </Badge>
        ) : null}
      </div>

      <div className="mt-auto pt-5">
        <Button
          href={whatsappLink(
            `Hi! I'm interested in ${service.name} at Smile District. Could you share more details?`
          )}
          variant={accent === "blush" ? "primary" : "whatsapp"}
          size="sm"
          className="w-full"
        >
          <MessageCircle size={16} />
          Enquire on WhatsApp
        </Button>
      </div>
    </article>
    </>
  );
}
