"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { ensureGsapRegistered } from "@/lib/gsap";
import { cn } from "@/lib/utils";

interface ShowcaseCard {
  number: string;
  title: string;
  subtitle: string;
  description: string;
  href: string;
  image: string;
  secondaryImages?: { src: string; alt: string }[];
  tags: string[];
  colSpan: string;
  imageAspect: string;
  theme: "light" | "dark";
}

const SHOWCASE_CARDS: ShowcaseCard[] = [
  {
    number: "01",
    title: "3D PRINTING",
    subtitle: "FDM & 12K Resin Fabrication",
    description:
      "Showcase-worthy 3D printed toys, articulated flexi companions, keychains, anime figures, and bespoke custom models produced on Creality and Elegoo machines.",
    href: "/services#3d-printing",
    image: "/images/3d-hero-showcase.jpg",
    secondaryImages: [
      { src: "/images/3d-flexi-keychains.jpg", alt: "3D printed flexi toys and keychains" },
      { src: "/images/3d-anime-miniatures.jpg", alt: "Resin anime bust and miniature castle" },
    ],
    tags: ["Toys & Flexi", "Keychains", "Anime Figures", "Custom Models"],
    colSpan: "lg:col-span-7",
    imageAspect: "aspect-[16/10] sm:aspect-[16/9]",
    theme: "light",
  },
  {
    number: "02",
    title: "CUP & BOTTLE PRINTING",
    subtitle: "Sublimation & Custom Vessels",
    description:
      "Personalised ceramic mugs, custom insulated water bottles, and full-wrap archival photo printing crafted for gifting and cohesive brand kits.",
    href: "/services#cup-bottle-printing",
    image: "/images/mugs-bottles-printing.jpg",
    secondaryImages: [
      { src: "/images/laser-engraved-bottle.jpg", alt: "Custom matte green bottle" },
    ],
    tags: ["Personalised Mugs", "Custom Bottles", "Photo Printing"],
    colSpan: "lg:col-span-5",
    imageAspect: "aspect-[4/3] lg:aspect-[5/4]",
    theme: "light",
  },
  {
    number: "03",
    title: "LASER PRINTING",
    subtitle: "Wood, Metal & Acrylic Engraving",
    description:
      "Precision laser-engraved wooden boards, desk and exterior house nameplates, monogrammed flasks, and intricate custom acrylic creations built to last.",
    href: "/services#wooden-products",
    image: "/images/wooden-craft.jpg",
    secondaryImages: [
      { src: "/images/laser-engraved-bottle.jpg", alt: "Laser engraved mountain steel bottle" },
    ],
    tags: ["Wooden Boards", "Nameplates", "Acrylic Engraving"],
    colSpan: "lg:col-span-5",
    imageAspect: "aspect-[4/3] lg:aspect-[5/4]",
    theme: "dark",
  },
  {
    number: "04",
    title: "PHOTO FRAMES",
    subtitle: "A3, Gallery & Bespoke Framing",
    description:
      "Timeless personalised photo frames, heirloom family frames, and multi-opening collage designs crafted in solid oak, walnut, and museum-grade acrylic.",
    href: "/services#photo-frames",
    image: "/images/photo-frames-collection.jpg",
    tags: ["Personalised Frames", "Family Frames", "Collage Designs", "A3 & Larger"],
    colSpan: "lg:col-span-7",
    imageAspect: "aspect-[16/10] sm:aspect-[16/9]",
    theme: "light",
  },
];

export function ServicesOverviewSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const { gsap } = ensureGsapRegistered();

    const ctx = gsap.context(() => {
      // Subtle lift reveal without hiding cards at opacity:0 before trigger fires
      gsap.fromTo(
        ".service-bento-card",
        { y: 26 },
        {
          y: 0,
          duration: 0.75,
          stagger: 0.1,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: ".services-bento-grid",
            start: "top 92%",
            once: true,
          },
        }
      );

      // Gentle scrubbed parallax inside each card hero image
      const parallaxImgs = el.querySelectorAll<HTMLImageElement>(".service-parallax-img");
      parallaxImgs.forEach((img) => {
        const card = img.closest(".service-bento-card");
        if (!card) return;
        gsap.fromTo(
          img,
          { yPercent: -5, scale: 1.09 },
          {
            yPercent: 5,
            scale: 1.03,
            ease: "none",
            scrollTrigger: {
              trigger: card,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.9,
            },
          }
        );
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="our-services"
      ref={sectionRef}
      className="relative scroll-mt-24 bg-cream-light py-16 sm:py-20 lg:py-24 border-b border-forest/10 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Tight Editorial Section Header */}
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between mb-10 lg:mb-12">
          <div className="space-y-3 max-w-2xl">
            <Badge variant="outline">Our Services</Badge>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-[3.35rem] font-medium leading-[1.03] tracking-[-0.025em] text-ink">
              Four disciplines,{" "}
              <span className="italic text-forest">one creative lab.</span>
            </h2>
          </div>

          <div className="max-w-sm space-y-3">
            <p className="text-sm sm:text-[15px] leading-relaxed text-ink-muted">
              Every piece is designed, printed, engraved, or framed in-house so textures,
              colours, and finishing stay remarkably consistent.
            </p>
            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-forest transition-colors hover:text-coral"
            >
              Explore All Services
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        {/* Asymmetric Creative 12-Column Editorial Bento Showcase */}
        <div className="services-bento-grid grid gap-6 md:grid-cols-2 lg:grid-cols-12">
          {SHOWCASE_CARDS.map((card) => {
            const isDark = card.theme === "dark";

            return (
              <Link
                key={card.number}
                href={card.href}
                className={cn(
                  "service-bento-card group relative flex flex-col overflow-hidden rounded-[2rem] border transition-all duration-500 hover:-translate-y-1 studio-shadow-sm hover:shadow-[0_32px_70px_-30px_rgba(27,36,29,0.28)] md:col-span-1",
                  card.colSpan,
                  isDark
                    ? "border-forest-deep bg-forest text-cream"
                    : "border-forest/12 bg-white text-ink"
                )}
                data-cursor="Explore"
              >
                {/* Large Photography Frame with Scrub Parallax + Hover Zoom */}
                <div
                  className={cn(
                    "relative w-full overflow-hidden",
                    card.imageAspect,
                    isDark ? "bg-forest-deep" : "bg-cream"
                  )}
                >
                  <img
                    src={card.image}
                    alt={card.title}
                    className="service-parallax-img h-full w-full object-cover will-change-transform transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110"
                  />

                  {/* Subtle vignette for top pill contrast */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-ink/25 to-transparent"
                  />

                  {/* Top-left Number & Subtitle badge */}
                  <div className="absolute left-4 top-4 sm:left-5 sm:top-5 flex items-center gap-2">
                    <span className="inline-flex h-8 items-center rounded-full bg-coral px-3 font-mono text-[11px] font-bold tracking-[0.14em] text-ink shadow-sm">
                      {card.number}
                    </span>
                    <span
                      className={cn(
                        "hidden sm:inline-flex h-8 items-center rounded-full px-3.5 font-mono text-[10px] uppercase tracking-[0.14em] backdrop-blur-md",
                        isDark
                          ? "bg-forest/85 text-cream border border-cream/15"
                          : "bg-cream/92 text-forest"
                      )}
                    >
                      {card.subtitle}
                    </span>
                  </div>

                  {/* Secondary Detail Mini-Gallery Insets */}
                  {card.secondaryImages && card.secondaryImages.length > 0 && (
                    <div className="absolute bottom-3.5 right-3.5 flex items-center gap-2">
                      {card.secondaryImages.map((thumb) => (
                        <div
                          key={thumb.src}
                          className="h-12 w-14 sm:h-14 sm:w-16 overflow-hidden rounded-xl border-2 border-cream/90 bg-cream shadow-md transition-transform duration-500 group-hover:-translate-y-1"
                        >
                          <img
                            src={thumb.src}
                            alt={thumb.alt}
                            className="h-full w-full object-cover"
                          />
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Editorial Card Content */}
                <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-coral sm:hidden mb-1">
                          {card.subtitle}
                        </p>
                        <h3
                          className={cn(
                            "font-display text-2xl sm:text-3xl font-medium tracking-[-0.015em] transition-colors",
                            isDark
                              ? "text-cream group-hover:text-coral"
                              : "text-ink group-hover:text-forest"
                          )}
                        >
                          {card.title}
                        </h3>
                      </div>

                      <span
                        className={cn(
                          "mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-all duration-300",
                          isDark
                            ? "border-cream/25 text-cream group-hover:border-coral group-hover:bg-coral group-hover:text-ink"
                            : "border-forest/20 text-forest group-hover:border-coral group-hover:bg-coral group-hover:text-ink"
                        )}
                      >
                        <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                    </div>

                    <p
                      className={cn(
                        "text-sm leading-relaxed max-w-xl",
                        isDark ? "text-cream/80" : "text-ink-muted"
                      )}
                    >
                      {card.description}
                    </p>
                  </div>

                  {/* Bottom Tags + Explore Button Row */}
                  <div
                    className={cn(
                      "mt-6 flex flex-wrap items-center justify-between gap-3 border-t pt-4",
                      isDark ? "border-cream/15" : "border-forest/10"
                    )}
                  >
                    <div className="flex flex-wrap gap-1.5">
                      {card.tags.map((tag) => (
                        <span
                          key={tag}
                          className={cn(
                            "rounded-full px-2.5 py-1 text-[10px] font-medium tracking-wide",
                            isDark
                              ? "bg-cream/10 text-cream/90"
                              : "bg-cream text-forest"
                          )}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <span
                      className={cn(
                        "inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold transition-colors",
                        isDark
                          ? "bg-coral text-ink group-hover:bg-cream"
                          : "bg-forest text-cream group-hover:bg-coral group-hover:text-ink"
                      )}
                    >
                      Explore
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
