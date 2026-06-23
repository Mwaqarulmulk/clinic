"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X, ChevronDown, Phone, MessageCircle } from "lucide-react";
import { mainNav, site } from "@/lib/constants";
import { LogoMark } from "@/components/ui/BrandIcons";
import { Button } from "@/components/ui/Button";
import { whatsappLink, phoneLink, formatPhone, cn } from "@/lib/utils";

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openGroup, setOpenGroup] = useState<string | null>(null);
  const [hovered, setHovered] = useState<string | null>(null);

  // Scroll-aware glass background (§5 fixed-element-offset)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll when mobile menu open + close on route change
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  useEffect(() => {
    setMobileOpen(false);
    setOpenGroup(null);
  }, [pathname]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <>
      <a href="#main" className="skip-link">
        Skip to main content
      </a>

      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-300",
          scrolled
            ? "glass shadow-soft"
            : "bg-transparent"
        )}
        style={{ height: "var(--header-h)" }}
      >
        <div className="mx-auto flex h-full max-w-7xl items-center justify-between gap-4 px-5 sm:px-6 lg:px-8">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-2.5 rounded-lg focus-visible:ring-2 focus-visible:ring-clinic-500"
            aria-label={`${site.name} home`}
          >
            <LogoMark className="shrink-0" />
            <span className="flex flex-col leading-none">
              <span className="font-display text-lg font-bold tracking-tight text-ink">
                Smile District
              </span>
              <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-clinic-600">
                Dental & Aesthetic
              </span>
            </span>
          </Link>

          {/* Desktop nav */}
          <nav
            className="hidden items-center gap-1 lg:flex"
            aria-label="Primary"
            onMouseLeave={() => setHovered(null)}
          >
            {mainNav.map((item) => {
              const hasMenu = "children" in item && item.children;
              const active = isActive(item.href);
              return (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => setHovered(hasMenu ? item.label : null)}
                >
                  <Link
                    href={item.href}
                    className={cn(
                      "inline-flex items-center gap-1 rounded-full px-3.5 py-2 text-sm font-medium transition-colors",
                      active
                        ? "text-clinic-700"
                        : "text-ink-soft hover:text-clinic-700"
                    )}
                    aria-expanded={hasMenu ? hovered === item.label : undefined}
                  >
                    {item.label}
                    {hasMenu ? (
                      <ChevronDown
                        size={14}
                        className={cn(
                          "transition-transform",
                          hovered === item.label && "rotate-180"
                        )}
                      />
                    ) : null}
                  </Link>

                  {/* Mega menu */}
                  {hasMenu && hovered === item.label ? (
                    <div className="absolute left-1/2 top-full z-50 w-64 -translate-x-1/2 pt-3">
                      <div className="glass overflow-hidden rounded-2xl p-2 shadow-card animate-fade-up">
                        {item.children!.map((child) => (
                          <Link
                            key={child.href}
                            href={child.href}
                            className={cn(
                              "block rounded-xl px-3 py-2 text-sm transition-colors hover:bg-clinic-50",
                              "featured" in child && child.featured
                                ? "font-semibold text-clinic-700"
                                : "text-ink-soft"
                            )}
                          >
                            {child.label}
                          </Link>
                        ))}
                      </div>
                    </div>
                  ) : null}
                </div>
              );
            })}
          </nav>

          {/* Desktop CTAs */}
          <div className="hidden items-center gap-2 lg:flex">
            <a
              href={phoneLink()}
              className="inline-flex h-11 items-center gap-2 rounded-full px-3 text-sm font-medium text-ink-soft transition-colors hover:text-clinic-700"
            >
              <Phone size={16} className="shrink-0" />
              <span className="tabular">{formatPhone()}</span>
            </a>
            <Button href={whatsappLink("Hi! I'd like to book an appointment.")} variant="whatsapp" size="md">
              <MessageCircle size={18} className="shrink-0" />
              Book on WhatsApp
            </Button>
          </div>

          {/* Mobile toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full text-ink lg:hidden"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </header>

      {/* Mobile menu overlay */}
      <div
        className={cn(
          "fixed inset-0 z-40 lg:hidden",
          mobileOpen ? "pointer-events-auto" : "pointer-events-none"
        )}
        aria-hidden={!mobileOpen}
      >
        <div
          className={cn(
            "absolute inset-0 bg-clinic-950/40 backdrop-blur-sm transition-opacity duration-300",
            mobileOpen ? "opacity-100" : "opacity-0"
          )}
          onClick={() => setMobileOpen(false)}
        />
        <nav
          className={cn(
            "absolute right-0 top-0 flex h-full w-[88%] max-w-sm flex-col bg-cream shadow-2xl transition-transform duration-300 ease-out",
            mobileOpen ? "translate-x-0" : "translate-x-full"
          )}
          aria-label="Mobile"
        >
          <div
            className="flex items-center justify-between px-5"
            style={{ height: "var(--header-h)" }}
          >
            <span className="font-display text-lg font-bold">Menu</span>
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full hover:bg-clinic-50"
              aria-label="Close menu"
            >
              <X size={24} />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto px-3 pb-6">
            {mainNav.map((item) => {
              const hasMenu = "children" in item && item.children;
              const active = isActive(item.href);
              if (!hasMenu) {
                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    className={cn(
                      "block rounded-xl px-4 py-3 text-base font-medium",
                      active ? "bg-clinic-50 text-clinic-700" : "text-ink"
                    )}
                  >
                    {item.label}
                  </Link>
                );
              }
              const open = openGroup === item.label;
              return (
                <div key={item.label}>
                  <button
                    type="button"
                    onClick={() =>
                      setOpenGroup(open ? null : item.label)
                    }
                    className="flex w-full items-center justify-between rounded-xl px-4 py-3 text-base font-medium text-ink"
                    aria-expanded={open}
                  >
                    {item.label}
                    <ChevronDown
                      size={18}
                      className={cn(
                        "transition-transform",
                        open && "rotate-180"
                      )}
                    />
                  </button>
                  {open ? (
                    <div className="ml-3 mb-1 border-l-2 border-clinic-100 pl-3">
                      {item.children!.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          className="block rounded-lg px-3 py-2 text-sm text-ink-soft hover:bg-clinic-50"
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  ) : null}
                </div>
              );
            })}
          </div>

          <div className="space-y-2 border-t border-clinic-100 p-4">
            <Button
              href={whatsappLink("Hi! I'd like to book an appointment.")}
              variant="whatsapp"
              size="lg"
              className="w-full"
            >
              <MessageCircle size={18} className="shrink-0" />
              Book on WhatsApp
            </Button>
            <Button href={phoneLink()} variant="outline" size="lg" className="w-full">
              <Phone size={18} className="shrink-0" />
              {formatPhone()}
            </Button>
          </div>
        </nav>
      </div>
    </>
  );
}
