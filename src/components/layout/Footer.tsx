"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { Instagram, Facebook, MapPin, Phone, Mail, Clock, MessageCircle } from "lucide-react";
import { LogoMark } from "@/components/ui/BrandIcons";
import { Container } from "@/components/ui/Container";
import { site, footerNav } from "@/lib/constants";
import { whatsappLink, phoneLink, formatPhone } from "@/lib/utils";

export function Footer() {
  const year = new Date().getFullYear();
  const [email, setEmail] = useState("");

  useEffect(() => {
    // Obfuscate email by reversing it in raw HTML and restoring on mount
    const reversed = site.email.split("").reverse().join("");
    setEmail(reversed.split("").reverse().join(""));
  }, []);

  return (
    <footer className="relative mt-20 overflow-hidden bg-clinic-950 text-cream/80">
      {/* Decorative top glow */}
      <div
        className="pointer-events-none absolute -top-px left-0 right-0 h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent, rgba(20,184,160,0.6), transparent)",
        }}
      />
      <div className="pointer-events-none absolute -top-40 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-clinic-500/20 blur-3xl" />

      <Container className="relative py-16">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Brand + contact */}
          <div className="lg:col-span-4">
            <Link href="/" className="flex items-center gap-2.5">
              <LogoMark />
              <span className="flex flex-col leading-none">
                <span className="font-display text-xl font-bold text-cream">
                  Smile District
                </span>
                <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-clinic-300">
                  Dental & Aesthetic
                </span>
              </span>
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-cream/70">
              Bahria Town&apos;s highest-rated dental & aesthetic clinic. Expert
              dentistry, advanced aesthetics, and a calming premium experience —
              rated <span className="font-semibold text-gold-400">5.0 on Google</span>.
            </p>

            <ul className="mt-6 space-y-3 text-sm">
              <li className="flex gap-3">
                <MapPin
                  size={18}
                  className="mt-0.5 shrink-0 text-clinic-400"
                />
                <span>{site.address.full}</span>
              </li>
              <li className="flex gap-3">
                <Phone
                  size={18}
                  className="mt-0.5 shrink-0 text-clinic-400"
                />
                <a
                  href={phoneLink()}
                  className="link-underline tabular text-cream/80 hover:text-cream"
                >
                  {formatPhone()}
                </a>
              </li>
              <li className="flex gap-3">
                <Mail
                  size={18}
                  className="mt-0.5 shrink-0 text-clinic-400"
                />
                {email ? (
                  <a
                    href={`mailto:${email}`}
                    className="link-underline text-cream/80 hover:text-cream"
                  >
                    {email}
                  </a>
                ) : (
                  <span className="text-cream/40">Loading email...</span>
                )}
              </li>
            </ul>

            <div className="mt-6 flex items-center gap-3">
              <a
                href={site.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/5 text-cream/80 transition-colors hover:bg-clinic-500 hover:text-white"
              >
                <Instagram size={18} />
              </a>
              <a
                href={site.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/5 text-cream/80 transition-colors hover:bg-clinic-500 hover:text-white"
              >
                <Facebook size={18} />
              </a>
              <a
                href={whatsappLink("Hi! I'd like to know more about your services.")}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/5 text-cream/80 transition-colors hover:bg-[#25D366] hover:text-white"
              >
                <MessageCircle size={18} />
              </a>
            </div>
          </div>

          {/* Link columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-6">
            <FooterColumn
              title="Services"
              links={footerNav.services}
            />
            <FooterColumn title="Clinic" links={footerNav.clinic} />
            <FooterColumn title="Support" links={footerNav.support} />
          </div>

          {/* Hours */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-cream">
              Hours
            </h3>
            <ul className="mt-4 space-y-2 text-sm">
              {site.hours.map((h) => (
                <li key={h.day} className="flex items-start gap-2">
                  <Clock
                    size={14}
                    className="mt-1 shrink-0 text-clinic-400"
                  />
                  <span>
                    <span className="block text-cream/90">{h.day}</span>
                    <span className="tabular text-cream/60">{h.time}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-cream/50 sm:flex-row">
          <p>
            © {year} {site.legalName}. All rights reserved.
          </p>
          <p className="flex items-center gap-1.5">
            Crafted with
            <span className="text-blush-400">♥</span>
            in Lahore, Pakistan
          </p>
        </div>
      </Container>
    </footer>
  );
}

function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: readonly { label: string; href: string }[];
}) {
  return (
    <div>
      <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-cream">
        {title}
      </h3>
      <ul className="mt-4 space-y-2.5 text-sm">
        {links.map((l) => (
          <li key={l.href}>
            <Link
              href={l.href}
              className="text-cream/70 transition-colors hover:text-clinic-300"
            >
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
