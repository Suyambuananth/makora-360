"use client";

import React, { useEffect, useState } from "react";
import { ArrowUpRight, Clock, Layers, Ruler, Sparkles } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useOrderDrawer } from "@/components/providers/OrderContext";
import { formatDesignTypeLabel } from "@/lib/utils";
import type { Product } from "@/types";

interface ProductDetailDialogProps {
  product: Product | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function ProductDetailDialog({
  product,
  open,
  onOpenChange,
}: ProductDetailDialogProps) {
  const { openOrderDrawer } = useOrderDrawer();
  const [activeImage, setActiveImage] = useState<string>("");

  useEffect(() => {
    if (product) {
      setActiveImage(product.image);
    }
  }, [product]);

  if (!product) return null;

  const images =
    product.gallery && product.gallery.length > 0 ? product.gallery : [product.image];

  const handleOrder = () => {
    onOpenChange(false);
    openOrderDrawer({
      serviceCategory: product.serviceCategory,
      productName: product.name,
      designType: product.designType,
    });
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl p-5 sm:p-7 md:p-8">
        <div className="grid gap-7 md:grid-cols-12 items-start">
          {/* Image Gallery */}
          <div className="md:col-span-6 space-y-3">
            <div className="overflow-hidden rounded-2xl border border-forest/12 bg-cream aspect-[4/3]">
              <img
                src={activeImage || product.image}
                alt={product.name}
                className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
              />
            </div>

            {images.length > 1 && (
              <div className="flex gap-2.5">
                {images.map((src) => (
                  <button
                    key={src}
                    type="button"
                    onClick={() => setActiveImage(src)}
                    className={`h-16 w-20 overflow-hidden rounded-xl border-2 transition-all ${
                      activeImage === src
                        ? "border-coral shadow-sm"
                        : "border-transparent opacity-70 hover:opacity-100"
                    }`}
                  >
                    <img
                      src={src}
                      alt=""
                      className="h-full w-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Specifications */}
          <div className="md:col-span-6 flex flex-col justify-between space-y-5 pr-4">
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-2">
                <Badge
                  variant={product.designType === "customised" ? "coral" : "forest"}
                >
                  {product.designType === "customised" && (
                    <Sparkles className="h-2.5 w-2.5" />
                  )}
                  {formatDesignTypeLabel(product.designType)}
                </Badge>
                <Badge variant="outline">{product.subCategory}</Badge>
              </div>

              <DialogTitle className="text-2xl sm:text-3xl leading-tight">
                {product.name}
              </DialogTitle>

              <p className="font-mono text-base font-semibold text-forest">
                Starting from {product.startingPrice}
                <span className="ml-2 text-[11px] font-normal text-ink-muted">
                  (Indicative studio pricing)
                </span>
              </p>

              <DialogDescription className="text-sm leading-relaxed text-ink-muted">
                {product.description}
              </DialogDescription>
            </div>

            {/* Technical spec rows */}
            <div className="space-y-2.5 rounded-2xl border border-forest/12 bg-white p-4">
              {product.material && (
                <div className="flex items-start gap-3 text-xs">
                  <Layers className="mt-0.5 h-4 w-4 shrink-0 text-coral" />
                  <div>
                    <p className="font-mono uppercase tracking-[0.12em] text-ink-muted">
                      Material
                    </p>
                    <p className="font-medium text-ink">{product.material}</p>
                  </div>
                </div>
              )}
              {product.dimensions && (
                <div className="flex items-start gap-3 text-xs pt-2 border-t border-forest/8">
                  <Ruler className="mt-0.5 h-4 w-4 shrink-0 text-coral" />
                  <div>
                    <p className="font-mono uppercase tracking-[0.12em] text-ink-muted">
                      Dimensions
                    </p>
                    <p className="font-medium text-ink">{product.dimensions}</p>
                  </div>
                </div>
              )}
              {product.leadTime && (
                <div className="flex items-start gap-3 text-xs pt-2 border-t border-forest/8">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-coral" />
                  <div>
                    <p className="font-mono uppercase tracking-[0.12em] text-ink-muted">
                      Estimated Turnaround
                    </p>
                    <p className="font-medium text-ink">{product.leadTime}</p>
                  </div>
                </div>
              )}
            </div>

            <div className="flex flex-wrap gap-3 pt-1">
              <Button variant="coral" size="lg" onClick={handleOrder} className="flex-1 gap-2">
                {product.designType === "customised"
                  ? "Customise This Design"
                  : "Enquire to Order"}
                <ArrowUpRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
