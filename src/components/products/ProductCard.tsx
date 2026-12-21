"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { cn, formatDesignTypeLabel } from "@/lib/utils";
import type { Product } from "@/types";

interface ProductCardProps {
  product: Product;
  onSelect: (product: Product) => void;
  className?: string;
  compact?: boolean;
}

export function ProductCard({
  product,
  onSelect,
  className,
  compact = false,
}: ProductCardProps) {
  const isCustom = product.designType === "customised";

  return (
    <motion.article
      whileHover={{ y: -6 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        "group relative flex h-full flex-col overflow-hidden rounded-3xl border border-forest/12 bg-white transition-shadow duration-500 hover:shadow-[0_26px_60px_-28px_rgba(27,36,29,0.28)]",
        className
      )}
    >
      {/* Product Image with smooth zoom */}
      <button
        type="button"
        onClick={() => onSelect(product)}
        className={cn(
          "relative block w-full overflow-hidden bg-cream text-left focus:outline-none",
          compact ? "aspect-[4/3]" : "aspect-[4/3]"
        )}
        data-cursor="View"
      >
        <img
          src={product.image}
          alt={product.name}
          className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-108"
        />

        {/* Subtle bottom tint only for badge contrast */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-ink/30 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

        {/* Category Design Badge */}
        <div className="absolute left-3.5 top-3.5 flex flex-wrap gap-1.5">
          <Badge variant={isCustom ? "coral" : "forest"} className="shadow-sm">
            {isCustom && <Sparkles className="h-2.5 w-2.5" />}
            {formatDesignTypeLabel(product.designType)}
          </Badge>
        </div>

        {/* Hover Arrow Indicator */}
        <span className="absolute bottom-3.5 right-3.5 flex h-9 w-9 items-center justify-center rounded-full bg-cream text-forest opacity-0 translate-y-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0">
          <ArrowUpRight className="h-4 w-4" />
        </span>
      </button>

      {/* Card Content */}
      <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
        <div className="space-y-2">
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted">
              {product.subCategory}
            </span>
            <span className="font-mono text-xs font-semibold text-forest">
              From {product.startingPrice}
            </span>
          </div>

          <h3 className="font-display text-xl font-medium leading-snug text-ink transition-colors duration-300 group-hover:text-forest">
            <button
              type="button"
              onClick={() => onSelect(product)}
              className="text-left focus:outline-none"
            >
              {product.name}
            </button>
          </h3>

          <p className="text-sm leading-relaxed text-ink-muted line-clamp-2">
            {product.shortDescription}
          </p>
        </div>

        <div className="mt-5 flex items-center justify-between border-t border-forest/10 pt-4">
          <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-ink-muted">
            {product.leadTime || "Studio Crafted"}
          </span>
          <button
            type="button"
            onClick={() => onSelect(product)}
            className="inline-flex items-center gap-1 text-xs font-semibold text-forest transition-colors hover:text-coral"
          >
            Product Details
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>
        </div>
      </div>
    </motion.article>
  );
}
