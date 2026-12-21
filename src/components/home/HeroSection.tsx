"use client";

import React, { useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { ArrowDownRight, ArrowUpRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ScrollIndicator } from "@/components/home/ScrollIndicator";
import { useOrderDrawer } from "@/components/providers/OrderContext";
import { ensureGsapRegistered } from "@/lib/gsap";
import { SITE } from "@/data/site";

const HeroSculpture = dynamic(
  () => import("@/components/three/HeroSculpture").then((mod) => mod.HeroSculpture),
  {
    ssr: false,
    loading: () => (
      <div className="relative h-full min-h-[360px] md:min-h-[480px] w-full overflow-hidden rounded-[2rem] border border-forest/12 bg-cream-light flex items-center justify-center">
        <div className="h-9 w-9 animate-spin rounded-full border-2 border-forest/20 border-t-coral" />
      </div>
    ),
  }
);

const MARQUEE_ITEMS = [
  "3D Model Printing",
  "Flexi Toys & Keychains",
  "Anime & Miniature Resin",
  "Cup & Bottle Printing",
  "Laser Engraving",
  "A3 & Gallery Photo Frames",
  "Wooden Name Boards",
  "Creality & Elegoo Lab",
];

export function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);
  const { openOrderDrawer } = useOrderDrawer();

  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const { gsap } = ensureGsapRegistered();
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power4.out" } });
      tl.from(".hero-reveal-line", {
        yPercent: 110,
        opacity: 0,
        duration: 0.95,
        stagger: 0.1,
        delay: 0.15,
      })
        .from(
          ".hero-fade",
          {
            y: 22,
            opacity: 0,
            duration: 0.75,
            stagger: 0.08,
          },
          "-=0.55"
        )
        .from(
          ".hero-visual-frame",
          {
            scale: 0.94,
            opacity: 0,
            duration: 1,
          },
          "-=0.85"
        );
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="hero-section"
      ref={heroRef}
      className="relative overflow-hidden bg-cream paper-grain pt-28 sm:pt-32 lg:pt-36"
    >
      {/* Subtle architectural concentric ring backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-44 top-10 h-[680px] w-[680px] rounded-full border border-forest/8"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 top-32 h-[480px] w-[480px] rounded-full border border-coral/15"
      />

      <div className="mx-auto max-w-7xl px-6 lg:px-8 pb-6 lg:pb-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          {/* Left Typography Column */}
          <div className="lg:col-span-6 space-y-8 relative z-10">
            <div className="hero-fade flex flex-wrap items-center gap-3">
              <Badge variant="forest">MAKORA 360 Studio</Badge>
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink-muted">
                3D · Laser · Drinkware · Framing · Wood
              </span>
            </div>

            <h1 className="font-display text-[clamp(2.9rem,6vw,5.4rem)] font-medium leading-[0.98] tracking-[-0.03em] text-ink">
              <span className="block overflow-hidden pb-1">
                <span className="hero-reveal-line block">Turning</span>
              </span>
              <span className="block overflow-hidden pb-1">
                <span className="hero-reveal-line block italic text-forest">
                  Imagination
                </span>
              </span>
              <span className="block overflow-hidden pb-1">
                <span className="hero-reveal-line block">
                  into <span className="text-coral">Reality</span>
                </span>
              </span>
            </h1>

            <p className="hero-fade max-w-lg text-base sm:text-lg leading-relaxed text-ink-muted">
              {SITE.heroDescription}
            </p>

            <div className="hero-fade flex flex-wrap items-center gap-3.5 pt-1">
              <Button asChild size="lg" variant="default" className="gap-2">
                <Link href="/products">
                  Explore Products
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button
                size="lg"
                variant="coral"
                onClick={() => openOrderDrawer({ designType: "customised" })}
                className="gap-2"
              >
                <Sparkles className="h-4 w-4" />
                Customise Your Design
              </Button>
            </div>

            {/* Subtle studio metadata row */}
            <div className="hero-fade grid grid-cols-3 gap-4 border-t border-forest/15 pt-7 max-w-md">
              <div>
                <p className="font-display text-2xl font-medium text-forest">04</p>
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
                  Craft Pillars
                </p>
              </div>
              <div>
                <p className="font-display text-2xl font-medium text-forest">12K</p>
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
                  Resin Detail
                </p>
              </div>
              <div>
                <p className="font-display text-2xl font-medium text-coral">360°</p>
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
                  Custom Studio
                </p>
              </div>
            </div>
          </div>

          {/* Right Interactive 3D Showcase + Editorial Card */}
          <div className="hero-visual-frame lg:col-span-6 relative">
            <div className="relative aspect-[4/4] sm:aspect-[5/4] lg:aspect-[5/5] w-full rounded-[2.25rem] border border-forest/12 bg-cream-light/85 studio-shadow overflow-hidden">
              {/* Background soft architectural grid */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-[0.06]"
                style={{
                  backgroundImage:
                    "linear-gradient(#2D4931 1px, transparent 1px), linear-gradient(90deg, #2D4931 1px, transparent 1px)",
                  backgroundSize: "40px 40px",
                }}
              />

              {/* Interactive R3F 3D Canvas */}
              <div className="relative z-10 h-full w-full">
                <HeroSculpture />
              </div>

              {/* Corner studio label */}
              <div className="pointer-events-none absolute left-5 top-5 z-20 flex items-center gap-2 rounded-full border border-forest/12 bg-white/85 px-3.5 py-1.5 backdrop-blur-sm">
                <span className="h-2 w-2 rounded-full bg-coral animate-pulse" />
                <span className="font-mono text-[10px] uppercase tracking-[0.15em] text-forest">
                  Interactive 3D · Move Cursor
                </span>
              </div>

              {/* Floating Editorial Studio Photography Inset */}
              <Link
                href="/products"
                className="group absolute bottom-4 right-4 z-20 hidden sm:flex items-center gap-3 rounded-2xl border border-forest/12 bg-white/92 p-2 pr-4 backdrop-blur-md studio-shadow-sm transition-transform duration-300 hover:-translate-y-1"
              >
                <div className="h-14 w-16 overflow-hidden rounded-xl bg-cream">
                  <img
                    src="/images/3d-hero-showcase.jpg"
                    alt="MAKORA 360 3D Printed Collection"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
                <div>
                  <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-coral">
                    Studio Edit
                  </p>
                  <p className="text-xs font-semibold text-ink">
                    View Our Designs
                  </p>
                </div>
                <ArrowDownRight className="h-4 w-4 text-forest transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </Link>
            </div>
          </div>
        </div>
        {/* Animated Scroll Indicator centered below hero split */}
        <div className="mt-8 lg:mt-10 flex justify-center">
          <ScrollIndicator heroSelector="#hero-section" targetId="our-services" />
        </div>
      </div>

      {/* Tactile Forest Green Marquee Strip */}
      <div className="relative overflow-hidden border-y border-forest-deep bg-forest py-4 text-cream">
        <div className="flex w-max animate-makora-marquee items-center gap-10 pr-10">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <div key={`${item}-${idx}`} className="flex items-center gap-10 whitespace-nowrap">
              <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-cream/90">
                {item}
              </span>
              <span className="h-1.5 w-1.5 rounded-full bg-coral" aria-hidden="true" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
