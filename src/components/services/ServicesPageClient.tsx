"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Check, Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { OrderForm } from "@/components/order/OrderForm";
import { ScrollReveal, TextReveal } from "@/components/animations/Reveal";
import { SERVICES } from "@/data/services";
import type { ServiceCategory, ServiceCategorySlug } from "@/types";
import { cn } from "@/lib/utils";

function ServiceSectionBlock({
  service,
  onCustomOrderClick,
}: {
  service: ServiceCategory;
  onCustomOrderClick: (slug: ServiceCategorySlug, productName?: string) => void;
}) {
  const [threeDTab, setThreeDTab] = useState<"all" | "our-design" | "customised">(
    "all"
  );

  const visibleItems =
    service.hasDesignSplit && threeDTab !== "all"
      ? service.items.filter(
          (i) => i.designType === threeDTab || i.designType === "both"
        )
      : service.items;

  return (
    <section
      id={service.slug}
      className="scroll-mt-32 border-t border-forest/15 pt-16 pb-10"
    >
      <ScrollReveal className="grid gap-10 lg:grid-cols-12 items-start mb-12">
        {/* Left Service Identity */}
        <div className="lg:col-span-6 space-y-5">
          <div className="flex flex-wrap items-center gap-2.5">
            <Badge variant="forest">SERVICE {service.index}</Badge>
            <Badge variant="outline">{service.accentLabel}</Badge>
          </div>
          <h2 className="font-display text-4xl sm:text-5xl font-medium leading-[1.04] tracking-[-0.025em] text-ink">
            {service.title}
          </h2>
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-coral">
            {service.tagline}
          </p>
          <p className="text-sm sm:text-base leading-relaxed text-ink-muted max-w-xl">
            {service.description}
          </p>

          {/* Craft specs */}
          <div className="grid grid-cols-3 gap-4 border-y border-forest/12 py-4 max-w-xl">
            {service.craftSpecs.map((spec) => (
              <div key={spec.label}>
                <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-ink-muted">
                  {spec.label}
                </p>
                <p className="mt-1 text-xs font-semibold text-ink">{spec.value}</p>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap gap-3 pt-1">
            <Button asChild variant="outline" className="gap-2">
              <Link href={`/products?category=${service.slug}`}>
                Explore
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button
              variant="coral"
              onClick={() => onCustomOrderClick(service.slug)}
              className="gap-2"
            >
              <Sparkles className="h-4 w-4" />
              Custom Order
            </Button>
          </div>
        </div>

        {/* Right Hero Photo */}
        <div className="lg:col-span-6">
          <div className="group overflow-hidden rounded-[2rem] border border-forest/15 bg-white aspect-[4/3] studio-shadow">
            <img
              src={service.heroImage}
              alt={service.title}
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-106"
            />
          </div>
        </div>
      </ScrollReveal>

      {/* Optional 3D Printing Two-Category Split Toggle */}
      {service.hasDesignSplit && (
        <div className="mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl border border-forest/12 bg-white/80 p-4">
          <div className="space-y-0.5">
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-coral">
              3D Model Printing Divisions
            </p>
            <p className="text-sm font-medium text-ink">
              Browse <strong>1. Our Designs</strong> or <strong>2. Customised Designs</strong>
            </p>
          </div>
          <div className="flex flex-wrap gap-1.5 rounded-full bg-cream p-1 border border-forest/10 w-fit">
            {(
              [
                { id: "all", label: "All 3D Models" },
                { id: "our-design", label: "1. Our Designs" },
                { id: "customised", label: "2. Customised Designs" },
              ] as const
            ).map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setThreeDTab(t.id)}
                className={cn(
                  "rounded-full px-4 py-1.5 text-xs font-semibold transition-all",
                  threeDTab === t.id
                    ? "bg-forest text-cream"
                    : "text-ink-muted hover:text-forest"
                )}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Sub-Category Grid */}
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {visibleItems.map((item) => (
          <div
            key={item.id}
            className="group flex flex-col justify-between overflow-hidden rounded-3xl border border-forest/12 bg-white transition-all duration-300 hover:border-coral/60 hover:-translate-y-1 studio-shadow-sm"
          >
            <div>
              <div className="relative aspect-[16/10] overflow-hidden bg-cream">
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-106"
                />
                <span className="absolute left-3 top-3 rounded-full bg-cream/95 px-2.5 py-1 font-mono text-[9px] font-semibold uppercase tracking-[0.14em] text-forest">
                  {item.designType === "our-design"
                    ? "Our Design"
                    : item.designType === "customised"
                    ? "Customised"
                    : "Our & Custom"}
                </span>
              </div>

              <div className="p-5 space-y-2.5">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-display text-xl font-medium text-ink leading-snug">
                    {item.title}
                  </h3>
                  <span className="shrink-0 font-mono text-[11px] font-semibold text-forest">
                    {item.startingPrice}+
                  </span>
                </div>
                <p className="text-xs leading-relaxed text-ink-muted">
                  {item.description}
                </p>
                <ul className="space-y-1 pt-1">
                  {item.highlights.map((h) => (
                    <li
                      key={h}
                      className="flex items-center gap-2 text-[11px] text-ink/80"
                    >
                      <Check className="h-3 w-3 shrink-0 text-coral" />
                      {h}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-forest/10 px-5 py-3.5">
              <Link
                href={`/products?category=${service.slug}`}
                className="text-xs font-semibold text-forest hover:text-coral transition-colors"
              >
                Explore
              </Link>
              <button
                type="button"
                onClick={() => onCustomOrderClick(service.slug, item.title)}
                className="inline-flex items-center gap-1 rounded-full bg-forest/8 px-3.5 py-1.5 text-[11px] font-semibold text-forest transition-colors hover:bg-coral hover:text-ink"
              >
                Custom Order
                <ArrowUpRight className="h-3 w-3" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export function ServicesPageClient() {
  const [orderPreset, setOrderPreset] = useState<{
    service: ServiceCategorySlug;
    product: string;
  }>({
    service: "3d-printing",
    product: "",
  });

  const handleCustomOrderClick = (
    slug: ServiceCategorySlug,
    productName?: string
  ) => {
    setOrderPreset({
      service: slug,
      product: productName || "",
    });
    const el = document.getElementById("custom-order");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="bg-cream min-h-screen pt-32 pb-24">
      {/* Header */}
      <section className="mx-auto max-w-7xl px-6 lg:px-8 pb-12">
        <div className="space-y-4 max-w-3xl">
          <Badge variant="coral">Services & Orders</Badge>
          <TextReveal
            as="h1"
            className="font-display text-5xl sm:text-6xl font-medium leading-[1.02] tracking-[-0.03em] text-ink"
          >
            Crafted to your brief, <span className="italic text-forest">down to the layer.</span>
          </TextReveal>
          <p className="text-base text-ink-muted leading-relaxed">
            Explore our four specialised fabrication studios — 3D model printing, cup &
            bottle printing, archival photo frames, and engraved wooden products — then
            configure your custom order enquiry below.
          </p>
        </div>

        {/* Sticky Quick Jump Pills */}
        <div className="mt-8 flex flex-wrap gap-2">
          {SERVICES.map((svc) => (
            <a
              key={svc.slug}
              href={`#${svc.slug}`}
              className="rounded-full border border-forest/20 bg-white/80 px-4 py-2 text-xs font-semibold text-forest transition-colors hover:border-coral hover:bg-coral hover:text-ink"
            >
              {svc.index}. {svc.title}
            </a>
          ))}
          <a
            href="#custom-order"
            className="rounded-full bg-forest px-5 py-2 text-xs font-semibold text-cream transition-colors hover:bg-coral hover:text-ink"
          >
            Custom Order Form ↓
          </a>
        </div>
      </section>

      {/* Four Detailed Service Categories */}
      <div className="mx-auto max-w-7xl px-6 lg:px-8 space-y-12">
        {SERVICES.map((service) => (
          <ServiceSectionBlock
            key={service.slug}
            service={service}
            onCustomOrderClick={handleCustomOrderClick}
          />
        ))}
      </div>

      {/* Inline Full Custom Order UI */}
      <section
        id="custom-order"
        className="scroll-mt-24 mx-auto max-w-7xl px-6 lg:px-8 pt-24"
      >
        <div className="grid gap-10 lg:grid-cols-12 items-start">
          <div className="lg:col-span-5 space-y-5">
            <Badge variant="forest">Order Enquiry UI</Badge>
            <h2 className="font-display text-4xl sm:text-5xl font-medium leading-[1.04] tracking-[-0.025em] text-ink">
              Start your <span className="italic text-coral">custom order.</span>
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-ink-muted">
              Select a service category, specify whether you want one of our studio
              designs or a customised creation, add your description, and attach a
              reference photo preview.
            </p>

            <div className="rounded-3xl bg-forest p-6 text-cream space-y-3">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-coral">
                Frontend Demo Notice
              </p>
              <p className="text-sm leading-relaxed text-cream/80">
                This interactive interface operates completely on the frontend — no
                backend database, authentication, or payment gateway is connected.
                Submitting formats an instant studio enquiry summary right in your
                browser.
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <OrderForm
              initialService={orderPreset.service}
              initialProduct={orderPreset.product}
              initialDesignType="customised"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
