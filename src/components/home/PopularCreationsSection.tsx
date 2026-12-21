"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { ProductDetailDialog } from "@/components/products/ProductDetailDialog";
import { POPULAR_PRODUCTS } from "@/data/products";
import { ensureGsapRegistered } from "@/lib/gsap";
import { formatDesignTypeLabel } from "@/lib/utils";
import type { Product } from "@/types";

export function PopularCreationsSection() {
  const wrapperRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [selected, setSelected] = useState<Product | null>(null);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const track = trackRef.current;
    if (!wrapper || !track) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const { gsap } = ensureGsapRegistered();
    const mm = gsap.matchMedia();

    mm.add("(min-width: 1024px)", () => {
      const getScrollAmount = () => {
        const overflow = track.scrollWidth - wrapper.clientWidth + 96;
        return overflow > 0 ? -overflow : 0;
      };

      const tween = gsap.to(track, {
        x: getScrollAmount,
        ease: "none",
        scrollTrigger: {
          trigger: wrapper,
          start: "top top",
          end: () => `+=${Math.max(400, Math.abs(getScrollAmount()))}`,
          pin: true,
          scrub: 0.9,
          invalidateOnRefresh: true,
        },
      });

      return () => {
        tween.kill();
      };
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={wrapperRef}
      className="relative overflow-hidden bg-forest text-cream py-20 lg:py-24 lg:min-h-[92vh] lg:flex lg:flex-col lg:justify-center"
    >
      <div className="mx-auto w-full max-w-7xl px-6 lg:px-8 mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-3">
          <Badge variant="outlineLight">Popular Creations</Badge>
          <h2 className="font-display text-4xl sm:text-5xl font-medium tracking-[-0.025em] leading-[1.04]">
            Studio favourites, <span className="italic text-coral">on rotation.</span>
          </h2>
        </div>
        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-cream/65 flex items-center gap-2">
          <span>Scroll to explore gallery</span>
          <ArrowRight className="h-3.5 w-3.5 text-coral" />
        </p>
      </div>

      {/* Horizontal Gallery Track */}
      <div className="w-full overflow-x-auto lg:overflow-visible px-6 lg:px-8 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        <div
          ref={trackRef}
          className="flex gap-6 lg:gap-8 w-max lg:pr-16"
        >
          {POPULAR_PRODUCTS.map((product, index) => (
            <button
              key={product.id}
              type="button"
              onClick={() => setSelected(product)}
              className="group relative flex w-[290px] sm:w-[340px] lg:w-[380px] shrink-0 flex-col overflow-hidden rounded-[1.85rem] border border-cream/15 bg-forest-deep text-left transition-all duration-500 hover:border-coral/70"
              data-cursor="Inspect"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-cream">
                <img
                  src={product.image}
                  alt={product.name}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-108"
                />
                <span className="absolute left-4 top-4 rounded-full bg-cream/95 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-forest">
                  0{index + 1}
                </span>
              </div>

              <div className="flex flex-1 flex-col justify-between p-6 space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.14em]">
                    <span className="inline-flex items-center gap-1 text-coral">
                      {product.designType === "customised" && (
                        <Sparkles className="h-2.5 w-2.5" />
                      )}
                      {formatDesignTypeLabel(product.designType)}
                    </span>
                    <span className="text-cream/65">From {product.startingPrice}</span>
                  </div>
                  <h3 className="font-display text-2xl font-medium text-cream group-hover:text-coral transition-colors">
                    {product.name}
                  </h3>
                  <p className="text-xs leading-relaxed text-cream/70 line-clamp-2">
                    {product.shortDescription}
                  </p>
                </div>

                <div className="flex items-center justify-between border-t border-cream/12 pt-4 text-xs font-medium text-cream/85">
                  <span>{product.subCategory}</span>
                  <span className="text-coral group-hover:translate-x-1 transition-transform">
                    View details →
                  </span>
                </div>
              </div>
            </button>
          ))}

          {/* End card linking to full catalogue */}
          <Link
            href="/products"
            className="flex w-[260px] sm:w-[300px] shrink-0 flex-col items-center justify-center rounded-[1.85rem] border border-dashed border-coral/50 bg-forest-deep/60 p-8 text-center transition-colors hover:border-coral hover:bg-forest-deep"
          >
            <span className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-coral text-ink">
              <ArrowRight className="h-6 w-6" />
            </span>
            <p className="font-display text-2xl font-medium text-cream">
              Explore Complete Catalogue
            </p>
            <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.18em] text-cream/65">
              Our Designs & Customised
            </p>
          </Link>
        </div>
      </div>

      <ProductDetailDialog
        product={selected}
        open={Boolean(selected)}
        onOpenChange={(open) => !open && setSelected(null)}
      />
    </section>
  );
}
