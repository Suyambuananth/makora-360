"use client";

import React, { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Search, Sparkles } from "lucide-react";
import { ProductCard } from "@/components/products/ProductCard";
import { ProductDetailDialog } from "@/components/products/ProductDetailDialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { TextReveal } from "@/components/animations/Reveal";
import { useOrderDrawer } from "@/components/providers/OrderContext";
import { PRODUCTS } from "@/data/products";
import { SERVICES } from "@/data/services";
import type { DesignType, Product, ServiceCategorySlug } from "@/types";
import { cn } from "@/lib/utils";

type DivisionFilter = "all" | DesignType;
type CategoryFilter = "all" | ServiceCategorySlug;

export function ProductsCatalogClient({
  initialCategory = "all",
}: {
  initialCategory?: string;
}) {
  const { openOrderDrawer } = useOrderDrawer();
  const validInitialCategory: CategoryFilter = SERVICES.some(
    (s) => s.slug === initialCategory
  )
    ? (initialCategory as ServiceCategorySlug)
    : "all";

  const [division, setDivision] = useState<DivisionFilter>("all");
  const [category, setCategory] = useState<CategoryFilter>(validInitialCategory);
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<Product | null>(null);

  const filteredProducts = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PRODUCTS.filter((product) => {
      if (division !== "all" && product.designType !== division) return false;
      if (category !== "all" && product.serviceCategory !== category) return false;
      if (
        q &&
        !`${product.name} ${product.subCategory} ${product.shortDescription} ${product.tags.join(" ")}`
          .toLowerCase()
          .includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [division, category, query]);

  const ourDesigns = useMemo(
    () => filteredProducts.filter((p) => p.designType === "our-design"),
    [filteredProducts]
  );

  const customisedDesigns = useMemo(
    () => filteredProducts.filter((p) => p.designType === "customised"),
    [filteredProducts]
  );

  const resetFilters = () => {
    setDivision("all");
    setCategory("all");
    setQuery("");
  };

  return (
    <div className="bg-cream min-h-screen pt-32 pb-24">
      {/* Page Hero */}
      <section className="mx-auto max-w-7xl px-6 lg:px-8 pb-14 border-b border-forest/15">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8 space-y-4">
            <Badge variant="forest">MAKORA 360 Catalogue</Badge>
            <TextReveal
              as="h1"
              className="font-display text-5xl sm:text-6xl font-medium leading-[1.02] tracking-[-0.03em] text-ink"
            >
              Our curated edits & <span className="italic text-forest">custom crafts.</span>
            </TextReveal>
            <p className="max-w-2xl text-base text-ink-muted leading-relaxed">
              Explore ready-made pieces designed inside the MAKORA 360 studio alongside
              bespoke personalised commissions built around your story, brand, or home.
            </p>
          </div>
          <div className="lg:col-span-4 flex lg:justify-end">
            <Button
              variant="coral"
              size="lg"
              onClick={() => openOrderDrawer({ designType: "customised" })}
              className="gap-2"
            >
              <Sparkles className="h-4 w-4" />
              Request Custom Design
            </Button>
          </div>
        </div>
      </section>

      {/* Filter Bar */}
      <section className="sticky top-20 z-30 border-b border-forest/12 bg-cream/92 backdrop-blur-md py-4">
        <div className="mx-auto max-w-7xl px-6 lg:px-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          {/* Primary Division Toggle */}
          <div className="flex flex-wrap items-center gap-1.5 rounded-full border border-forest/15 bg-white/80 p-1 w-fit">
            {(
              [
                { key: "all", label: "All Collections" },
                { key: "our-design", label: "A. Our Designs" },
                { key: "customised", label: "B. Customised Designs" },
              ] as const
            ).map((tab) => (
              <button
                key={tab.key}
                type="button"
                onClick={() => setDivision(tab.key)}
                className={cn(
                  "rounded-full px-4 py-2 text-xs font-semibold transition-all duration-300",
                  division === tab.key
                    ? "bg-forest text-cream shadow-sm"
                    : "text-ink-muted hover:text-forest"
                )}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Search & Category Chips */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="relative">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search pieces..."
                className="h-10 w-52 sm:w-60 rounded-full border border-forest/20 bg-white pl-10 pr-4 text-xs text-ink placeholder:text-ink-muted/70 focus:border-forest focus:outline-none focus:ring-2 focus:ring-coral/35"
              />
            </div>

            <select
              aria-label="Filter by service category"
              value={category}
              onChange={(e) => setCategory(e.target.value as CategoryFilter)}
              className="h-10 rounded-full border border-forest/20 bg-white px-4 text-xs font-medium text-ink focus:border-forest focus:outline-none focus:ring-2 focus:ring-coral/35"
            >
              <option value="all">All Categories</option>
              {SERVICES.map((s) => (
                <option key={s.slug} value={s.slug}>
                  {s.title}
                </option>
              ))}
            </select>
          </div>
        </div>
      </section>

      {/* Main Divided Product Showcase */}
      <div className="mx-auto max-w-7xl px-6 lg:px-8 pt-14 space-y-20">
        {filteredProducts.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-forest/25 bg-cream-light py-20 px-6 text-center space-y-4">
            <p className="font-display text-2xl text-ink">
              No creations matched those filters.
            </p>
            <p className="text-sm text-ink-muted">
              Try clearing your search or switching back to all collections.
            </p>
            <Button variant="outline" onClick={resetFilters}>
              Reset Filters
            </Button>
          </div>
        ) : (
          <>
            {/* A. OUR DESIGNS */}
            {(division === "all" || division === "our-design") &&
              ourDesigns.length > 0 && (
                <section id="our-designs" className="space-y-8">
                  <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-forest/15 pb-5">
                    <div className="space-y-1.5">
                      <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-coral">
                        Collection A · Ready-Made
                      </p>
                      <h2 className="font-display text-3xl sm:text-4xl font-medium text-ink">
                        Our Designs
                      </h2>
                      <p className="text-sm text-ink-muted max-w-lg">
                        Signature ready-made creations designed in-house by MAKORA 360 —
                        available to order in studio brand palettes and standard sizing.
                      </p>
                    </div>
                    <span className="font-mono text-xs text-forest">
                      {ourDesigns.length} {ourDesigns.length === 1 ? "item" : "items"}
                    </span>
                  </div>

                  <motion.div
                    layout
                    className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3"
                  >
                    <AnimatePresence mode="popLayout">
                      {ourDesigns.map((product) => (
                        <motion.div
                          key={product.id}
                          layout
                          initial={{ opacity: 0, y: 18 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, scale: 0.96 }}
                          transition={{ duration: 0.35 }}
                        >
                          <ProductCard product={product} onSelect={setSelected} />
                        </motion.div>
                      ))}
                    </AnimatePresence>
                  </motion.div>
                </section>
              )}

            {/* B. CUSTOMISED DESIGNS */}
            {(division === "all" || division === "customised") &&
              customisedDesigns.length > 0 && (
                <section id="customised-designs" className="space-y-8">
                  <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-forest/15 pb-5">
                    <div className="space-y-1.5">
                      <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-coral">
                        Collection B · Made to Order
                      </p>
                      <h2 className="font-display text-3xl sm:text-4xl font-medium text-ink">
                        Customised Designs
                      </h2>
                      <p className="text-sm text-ink-muted max-w-lg">
                        Personalised objects crafted around your photographs, engraved
                        names, CAD models, wall dimensions, and bespoke material choices.
                      </p>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="font-mono text-xs text-forest">
                        {customisedDesigns.length}{" "}
                        {customisedDesigns.length === 1 ? "item" : "items"}
                      </span>
                      <Button
                        variant="coral"
                        size="sm"
                        onClick={() => openOrderDrawer({ designType: "customised" })}
                        className="gap-1.5"
                      >
                        Start Brief
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </Button>
                    </div>
                  </div>

                  <motion.div
                    layout
                    className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3"
                  >
                    <AnimatePresence mode="popLayout">
                      {customisedDesigns.map((product) => (
                        <motion.div
                          key={product.id}
                          layout
                          initial={{ opacity: 0, y: 18 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, scale: 0.96 }}
                          transition={{ duration: 0.35 }}
                        >
                          <ProductCard product={product} onSelect={setSelected} />
                        </motion.div>
                      ))}
                    </AnimatePresence>
                  </motion.div>
                </section>
              )}
          </>
        )}
      </div>

      <ProductDetailDialog
        product={selected}
        open={Boolean(selected)}
        onOpenChange={(open) => !open && setSelected(null)}
      />
    </div>
  );
}
