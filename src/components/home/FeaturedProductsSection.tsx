"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ProductCard } from "@/components/products/ProductCard";
import { ProductDetailDialog } from "@/components/products/ProductDetailDialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { TextReveal } from "@/components/animations/Reveal";
import { FEATURED_PRODUCTS } from "@/data/products";
import { ensureGsapRegistered } from "@/lib/gsap";
import type { Product } from "@/types";

export function FeaturedProductsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [selected, setSelected] = useState<Product | null>(null);
  const featured = FEATURED_PRODUCTS.slice(0, 6);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const { gsap } = ensureGsapRegistered();
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".featured-card-item",
        { y: 28 },
        {
          y: 0,
          duration: 0.72,
          stagger: 0.08,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: ".featured-grid",
            start: "top 92%",
            once: true,
          },
        }
      );
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative bg-cream py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between mb-14">
          <div className="space-y-4 max-w-xl">
            <Badge variant="coral">Featured Products</Badge>
            <TextReveal className="font-display text-4xl sm:text-5xl font-medium leading-[1.05] tracking-[-0.025em] text-ink">
              Signature pieces & <span className="italic text-forest">custom icons.</span>
            </TextReveal>
          </div>
          <Button asChild variant="outline" className="w-fit gap-2">
            <Link href="/products">
              View All Products
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>

        <div className="featured-grid grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((product) => (
            <div key={product.id} className="featured-card-item">
              <ProductCard product={product} onSelect={setSelected} />
            </div>
          ))}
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
