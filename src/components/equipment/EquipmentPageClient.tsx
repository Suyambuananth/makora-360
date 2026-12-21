"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Cpu, Layers, Sparkles, Gauge } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ScrollReveal, TextReveal } from "@/components/animations/Reveal";
import { useOrderDrawer } from "@/components/providers/OrderContext";
import { EQUIPMENT_BRANDS, EQUIPMENT_LIST } from "@/data/equipment";
import { cn } from "@/lib/utils";

type BrandFilter = "ALL" | "CREALITY" | "ELEGOO";

export function EquipmentPageClient() {
  const { openOrderDrawer } = useOrderDrawer();
  const [brandFilter, setBrandFilter] = useState<BrandFilter>("ALL");

  const visibleEquipment =
    brandFilter === "ALL"
      ? EQUIPMENT_LIST
      : EQUIPMENT_LIST.filter((e) => e.brand === brandFilter);

  return (
    <div className="bg-cream min-h-screen pt-32 pb-24">
      {/* Hero Header */}
      <section className="mx-auto max-w-7xl px-6 lg:px-8 pb-16 border-b border-forest/15">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8 space-y-4">
            <Badge variant="forest">Equipment & Technology Lab</Badge>
            <TextReveal
              as="h1"
              className="font-display text-5xl sm:text-6xl font-medium leading-[1.02] tracking-[-0.03em] text-ink"
            >
              Precision machines behind{" "}
              <span className="italic text-forest">every layer.</span>
            </TextReveal>
            <p className="max-w-2xl text-base text-ink-muted leading-relaxed">
              MAKORA 360 runs a dedicated dual-technology fleet featuring flagship{" "}
              <strong className="text-ink">Creality</strong> CoreXY FDM and{" "}
              <strong className="text-ink">Elegoo</strong> 12K MSLA resin systems —
              enabling both architectural strength and miniature collector fidelity.
            </p>
          </div>
          <div className="lg:col-span-4 flex lg:justify-end">
            <Button
              variant="coral"
              size="lg"
              onClick={() =>
                openOrderDrawer({
                  serviceCategory: "3d-printing",
                  designType: "customised",
                })
              }
              className="gap-2"
            >
              <Sparkles className="h-4 w-4" />
              Commission a Print
            </Button>
          </div>
        </div>
      </section>

      {/* Brand Profiles: 1. CREALITY & 2. ELEGOO */}
      <section className="mx-auto max-w-7xl px-6 lg:px-8 py-16">
        <div className="grid gap-7 md:grid-cols-2">
          {EQUIPMENT_BRANDS.map((brand, idx) => (
            <ScrollReveal key={brand.name} delay={idx * 0.1}>
              <div
                className={cn(
                  "flex h-full flex-col justify-between rounded-[2rem] p-8 sm:p-10 studio-shadow-sm border transition-all duration-500",
                  idx === 0
                    ? "bg-forest text-cream border-forest-deep"
                    : "bg-white text-ink border-forest/15"
                )}
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span
                      className={cn(
                        "font-mono text-[10px] uppercase tracking-[0.2em]",
                        idx === 0 ? "text-coral" : "text-coral"
                      )}
                    >
                      0{idx + 1} · Studio Partner Brand
                    </span>
                    <span
                      className={cn(
                        "rounded-full px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em]",
                        idx === 0
                          ? "bg-cream/12 text-cream"
                          : "bg-forest/8 text-forest"
                      )}
                    >
                      {brand.name}
                    </span>
                  </div>

                  <h2 className="font-display text-4xl sm:text-5xl font-medium tracking-[-0.02em]">
                    {brand.name}
                  </h2>
                  <p
                    className={cn(
                      "font-mono text-[11px] uppercase tracking-[0.15em]",
                      idx === 0 ? "text-cream/70" : "text-forest"
                    )}
                  >
                    {brand.origin}
                  </p>
                  <p
                    className={cn(
                      "text-sm leading-relaxed",
                      idx === 0 ? "text-cream/80" : "text-ink-muted"
                    )}
                  >
                    {brand.description}
                  </p>
                </div>

                <div
                  className={cn(
                    "mt-8 flex items-end justify-between border-t pt-6",
                    idx === 0 ? "border-cream/15" : "border-forest/12"
                  )}
                >
                  <div>
                    <p
                      className={cn(
                        "font-display text-3xl font-medium",
                        idx === 0 ? "text-coral" : "text-forest"
                      )}
                    >
                      {brand.highlightStat}
                    </p>
                    <p
                      className={cn(
                        "font-mono text-[10px] uppercase tracking-[0.14em]",
                        idx === 0 ? "text-cream/65" : "text-ink-muted"
                      )}
                    >
                      {brand.highlightLabel}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setBrandFilter(brand.name)}
                    className={cn(
                      "inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition-colors",
                      idx === 0
                        ? "bg-coral text-ink hover:bg-cream"
                        : "bg-forest text-cream hover:bg-coral hover:text-ink"
                    )}
                  >
                    Filter {brand.name}
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* Filter Bar for Technical Gallery */}
      <section className="mx-auto max-w-7xl px-6 lg:px-8 pt-4 pb-10">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-forest/15 pb-6">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-coral">
              Technical Gallery
            </p>
            <h2 className="mt-1 font-display text-3xl sm:text-4xl font-medium text-ink">
              In-House 3D Printer Fleet
            </h2>
          </div>

          <div className="flex items-center gap-1.5 rounded-full border border-forest/15 bg-white/80 p-1 w-fit">
            {(["ALL", "CREALITY", "ELEGOO"] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setBrandFilter(tab)}
                className={cn(
                  "rounded-full px-5 py-2 text-xs font-semibold tracking-wider transition-all duration-300",
                  brandFilter === tab
                    ? "bg-forest text-cream shadow-sm"
                    : "text-ink-muted hover:text-forest"
                )}
              >
                {tab === "ALL" ? "All Brands" : tab}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Technical Equipment Showcase Cards */}
      <section className="mx-auto max-w-7xl px-6 lg:px-8">
        <motion.div layout className="grid gap-8 lg:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {visibleEquipment.map((item) => (
              <motion.article
                key={item.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="group flex flex-col overflow-hidden rounded-[2rem] border border-forest/15 bg-white studio-shadow-sm transition-shadow duration-500 hover:shadow-[0_28px_65px_-28px_rgba(27,36,29,0.24)]"
              >
                {/* Studio Pedestal Image Container */}
                <div className="relative flex aspect-[4/3] items-center justify-center overflow-hidden bg-cream-light p-8 sm:p-10 border-b border-forest/10">
                  {/* Subtle drafting grid lines */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 opacity-[0.06]"
                    style={{
                      backgroundImage:
                        "linear-gradient(#2D4931 1px, transparent 1px), linear-gradient(90deg, #2D4931 1px, transparent 1px)",
                      backgroundSize: "32px 32px",
                    }}
                  />

                  <img
                    src={item.image}
                    alt={`${item.brand} ${item.model}`}
                    className="relative z-10 max-h-full max-w-full object-contain transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-106"
                  />

                  <div className="absolute left-5 top-5 z-20 flex items-center gap-2">
                    <Badge variant="forest">{item.brand}</Badge>
                    <Badge variant="cream">{item.featuredSpec}</Badge>
                  </div>

                  <span className="absolute right-5 top-5 z-20 inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1 font-mono text-[9px] uppercase tracking-[0.14em] text-forest border border-forest/10">
                    <span className="h-1.5 w-1.5 rounded-full bg-coral" />
                    {item.status}
                  </span>
                </div>

                {/* Spec Details */}
                <div className="flex flex-1 flex-col justify-between p-7 sm:p-8 space-y-6">
                  <div className="space-y-2.5">
                    <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-coral">
                      {item.category} · {item.role}
                    </p>
                    <h3 className="font-display text-3xl font-medium text-ink">
                      {item.brand} {item.model}
                    </h3>
                    <p className="text-sm leading-relaxed text-ink-muted">
                      {item.description}
                    </p>
                  </div>

                  {/* Specs 2x2 Grid */}
                  <div className="grid grid-cols-2 gap-3 rounded-2xl border border-forest/10 bg-cream/60 p-4">
                    {item.specs.map((spec) => (
                      <div key={spec.label} className="space-y-0.5">
                        <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-ink-muted">
                          {spec.label}
                        </p>
                        <p className="text-xs font-semibold text-ink">
                          {spec.value}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 border-t border-forest/10 pt-5">
                    <div className="flex flex-wrap gap-1.5">
                      {item.applications.map((app) => (
                        <span
                          key={app}
                          className="rounded-full bg-forest/8 px-3 py-1 text-[10px] font-medium text-forest"
                        >
                          {app}
                        </span>
                      ))}
                    </div>

                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() =>
                        openOrderDrawer({
                          serviceCategory: "3d-printing",
                          productName: `Custom Print (${item.brand} ${item.model})`,
                          designType: "customised",
                        })
                      }
                      className="gap-1.5"
                    >
                      Request Print
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Button>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </section>

      {/* FDM vs MSLA Technology Comparison */}
      <section className="mx-auto max-w-7xl px-6 lg:px-8 pt-24">
        <ScrollReveal>
          <div className="rounded-[2.25rem] border border-forest/15 bg-white p-8 sm:p-10 lg:p-12 studio-shadow-sm">
            <div className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-coral">
                  Choosing The Right Process
                </p>
                <h3 className="mt-1 font-display text-3xl font-medium text-ink">
                  FDM vs MSLA Resin Capabilities
                </h3>
              </div>
              <Button asChild variant="default" size="sm" className="w-fit gap-1.5">
                <Link href="/services#3d-printing">
                  Explore 3D Services
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </Button>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              <div className="rounded-2xl bg-cream/70 p-6 border border-forest/10 space-y-4">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-forest text-cream">
                    <Gauge className="h-5 w-5" />
                  </span>
                  <div>
                    <h4 className="font-display text-xl font-medium text-ink">
                      FDM Filament (Creality K1 & Elegoo Neptune)
                    </h4>
                    <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-forest">
                      Strength · Scale · Colour Variety
                    </p>
                  </div>
                </div>
                <ul className="space-y-2 text-sm text-ink-muted">
                  <li className="flex items-center gap-2">
                    <Layers className="h-4 w-4 text-coral shrink-0" />
                    Best for fluted home decor vases, flexi dragons & keychains
                  </li>
                  <li className="flex items-center gap-2">
                    <Cpu className="h-4 w-4 text-coral shrink-0" />
                    Build envelopes up to 300 × 300 × 300 mm in matte PLA+ & PETG
                  </li>
                </ul>
              </div>

              <div className="rounded-2xl bg-forest text-cream p-6 space-y-4">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-coral text-ink">
                    <Sparkles className="h-5 w-5" />
                  </span>
                  <div>
                    <h4 className="font-display text-xl font-medium">
                      MSLA 12K Resin (Elegoo Saturn 4)
                    </h4>
                    <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-coral">
                      Micro Detail · Smooth Surfaces
                    </p>
                  </div>
                </div>
                <ul className="space-y-2 text-sm text-cream/80">
                  <li className="flex items-center gap-2">
                    <Layers className="h-4 w-4 text-coral shrink-0" />
                    Best for anime busts, miniatures, castles & intricate props
                  </li>
                  <li className="flex items-center gap-2">
                    <Cpu className="h-4 w-4 text-coral shrink-0" />
                    19 × 24 µm XY resolution with smooth museum-ready finishing
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </section>
    </div>
  );
}
