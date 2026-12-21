"use client";

import React, { useEffect, useId, useMemo, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  CheckCircle2,
  ImagePlus,
  Sparkles,
  Trash2,
  ArrowRight,
  RotateCcw,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input, Label, Textarea } from "@/components/ui/form-fields";
import { SERVICES } from "@/data/services";
import { PRODUCTS } from "@/data/products";
import type { DesignType, OrderFormState, ServiceCategorySlug } from "@/types";
import { cn } from "@/lib/utils";

interface OrderFormProps {
  initialService?: ServiceCategorySlug | "";
  initialProduct?: string;
  initialDesignType?: DesignType;
  compact?: boolean;
  onSuccessClose?: () => void;
}

export function OrderForm({
  initialService = "3d-printing",
  initialProduct = "",
  initialDesignType = "customised",
  compact = false,
  onSuccessClose,
}: OrderFormProps) {
  const uid = useId();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [dragActive, setDragActive] = useState(false);

  const [form, setForm] = useState<OrderFormState>({
    customerName: "",
    contactInfo: "",
    serviceCategory: initialService,
    productName: initialProduct,
    designType: initialDesignType,
    description: "",
    quantity: 1,
    referenceImageName: null,
    referenceImagePreview: null,
  });

  useEffect(() => {
    setSubmittedRef(null);
    setForm((prev) => ({
      ...prev,
      serviceCategory: initialService || prev.serviceCategory || "3d-printing",
      productName: initialProduct || prev.productName,
      designType: initialDesignType || prev.designType,
    }));
  }, [initialService, initialProduct, initialDesignType]);

  const productOptions = useMemo(() => {
    const selectedService = SERVICES.find((s) => s.slug === form.serviceCategory);
    const serviceProducts = PRODUCTS.filter(
      (p) => !form.serviceCategory || p.serviceCategory === form.serviceCategory
    ).map((p) => p.name);
    const subItems = selectedService ? selectedService.items.map((i) => i.title) : [];
    return Array.from(new Set([...serviceProducts, ...subItems, "Other Custom Request"]));
  }, [form.serviceCategory]);

  const handleFile = (file: File | null) => {
    if (!file) return;
    if (!file.type.startsWith("image/")) return;
    const reader = new FileReader();
    reader.onload = () => {
      setForm((prev) => ({
        ...prev,
        referenceImageName: file.name,
        referenceImagePreview: typeof reader.result === "string" ? reader.result : null,
      }));
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.customerName.trim() || !form.serviceCategory) return;
    const refId = `MK-${Math.floor(10000 + Math.random() * 90000)}`;
    setSubmittedRef(refId);
  };

  const resetForm = () => {
    setSubmittedRef(null);
    setForm({
      customerName: "",
      contactInfo: "",
      serviceCategory: initialService || "3d-printing",
      productName: "",
      designType: "customised",
      description: "",
      quantity: 1,
      referenceImageName: null,
      referenceImagePreview: null,
    });
  };

  return (
    <AnimatePresence mode="wait">
      {submittedRef ? (
        <motion.div
          key="order-success"
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          className="rounded-3xl border border-forest/15 bg-white p-8 md:p-10 text-center space-y-5"
        >
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-forest text-cream">
            <CheckCircle2 className="h-8 w-8 text-coral" />
          </div>
          <div className="space-y-2">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-coral">
              Enquiry Draft Ready · {submittedRef}
            </p>
            <h3 className="font-display text-3xl font-medium text-ink">
              Thank you, {form.customerName}
            </h3>
            <p className="mx-auto max-w-md text-sm leading-relaxed text-ink-muted">
              Your frontend custom order enquiry has been previewed and formatted cleanly.
              No backend storage or payment is processed on this demo site.
            </p>
          </div>

          <div className="mx-auto max-w-md rounded-2xl bg-cream/70 p-4 text-left text-xs space-y-2 border border-forest/10">
            <div className="flex justify-between">
              <span className="font-mono uppercase text-ink-muted">Service</span>
              <span className="font-semibold text-ink">
                {SERVICES.find((s) => s.slug === form.serviceCategory)?.title}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="font-mono uppercase text-ink-muted">Product</span>
              <span className="font-semibold text-ink">
                {form.productName || "Custom Commission"}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="font-mono uppercase text-ink-muted">Type</span>
              <span className="font-semibold text-forest">
                {form.designType === "our-design" ? "Our Design" : "Customised Design"}
              </span>
            </div>
            {form.contactInfo && (
              <div className="flex justify-between">
                <span className="font-mono uppercase text-ink-muted">Contact</span>
                <span className="font-semibold text-ink truncate max-w-[180px]">
                  {form.contactInfo}
                </span>
              </div>
            )}
            <div className="flex justify-between">
              <span className="font-mono uppercase text-ink-muted">Quantity</span>
              <span className="font-semibold text-ink">{form.quantity} pcs</span>
            </div>
            {form.referenceImageName && (
              <div className="flex justify-between">
                <span className="font-mono uppercase text-ink-muted">Reference</span>
                <span className="font-semibold text-ink truncate max-w-[180px]">
                  {form.referenceImageName}
                </span>
              </div>
            )}
          </div>

          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <Button variant="outline" onClick={resetForm} className="gap-2">
              <RotateCcw className="h-3.5 w-3.5" />
              New Enquiry
            </Button>
            {onSuccessClose && (
              <Button variant="default" onClick={onSuccessClose}>
                Back to Studio
              </Button>
            )}
          </div>
        </motion.div>
      ) : (
        <motion.form
          key="order-form"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          onSubmit={handleSubmit}
          className={cn(
            "space-y-6 rounded-3xl border border-forest/15 bg-white/90 p-6 md:p-8 backdrop-blur-sm studio-shadow-sm",
            compact && "border-0 bg-transparent p-0 shadow-none"
          )}
        >
          {/* Design Type Segmented Toggle */}
          <div>
            <Label>Selection Type</Label>
            <div className="grid grid-cols-2 gap-2 rounded-2xl bg-cream p-1.5 border border-forest/10">
              {(
                [
                  { value: "our-design", label: "Our Design", sub: "Studio ready-made" },
                  { value: "customised", label: "Customised Design", sub: "Made to your brief" },
                ] as const
              ).map((opt) => {
                const active = form.designType === opt.value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => setForm((p) => ({ ...p, designType: opt.value }))}
                    className={cn(
                      "relative rounded-xl px-3 py-2.5 text-left transition-all duration-300",
                      active
                        ? "bg-forest text-cream shadow-sm"
                        : "text-ink-muted hover:text-ink"
                    )}
                  >
                    <div className="flex items-center gap-1.5 text-xs sm:text-sm font-semibold">
                      {active && <Sparkles className="h-3.5 w-3.5 text-coral" />}
                      {opt.label}
                    </div>
                    <p
                      className={cn(
                        "mt-0.5 text-[10px]",
                        active ? "text-cream/75" : "text-ink-muted/75"
                      )}
                    >
                      {opt.sub}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-3">
            <div className="sm:col-span-2">
              <Label htmlFor={`${uid}-customer-name`}>Customer Name *</Label>
              <Input
                id={`${uid}-customer-name`}
                required
                placeholder="e.g. Aarav Menon"
                value={form.customerName}
                onChange={(e) => setForm((p) => ({ ...p, customerName: e.target.value }))}
              />
            </div>

            <div>
              <Label htmlFor={`${uid}-quantity`}>Quantity</Label>
              <Input
                id={`${uid}-quantity`}
                type="number"
                min={1}
                max={500}
                value={form.quantity}
                onChange={(e) =>
                  setForm((p) => ({
                    ...p,
                    quantity: Math.max(1, Number(e.target.value) || 1),
                  }))
                }
              />
            </div>
          </div>

          <div>
            <Label htmlFor={`${uid}-contact`}>Phone or Email (Optional)</Label>
            <Input
              id={`${uid}-contact`}
              placeholder="e.g. +91 98XXX XXXXX or name@email.com"
              value={form.contactInfo}
              onChange={(e) => setForm((p) => ({ ...p, contactInfo: e.target.value }))}
            />
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <Label htmlFor={`${uid}-service`}>Service Category *</Label>
              <select
                id={`${uid}-service`}
                required
                value={form.serviceCategory}
                onChange={(e) =>
                  setForm((p) => ({
                    ...p,
                    serviceCategory: e.target.value as ServiceCategorySlug,
                    productName: "",
                  }))
                }
                className="flex h-12 w-full rounded-xl border border-forest/20 bg-white px-4 py-2 text-sm text-ink transition-colors focus-visible:border-forest focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-coral/40"
              >
                {SERVICES.map((svc) => (
                  <option key={svc.slug} value={svc.slug}>
                    {svc.title}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <Label htmlFor={`${uid}-product`}>Select Product</Label>
              <select
                id={`${uid}-product`}
                value={form.productName}
                onChange={(e) => setForm((p) => ({ ...p, productName: e.target.value }))}
                className="flex h-12 w-full rounded-xl border border-forest/20 bg-white px-4 py-2 text-sm text-ink transition-colors focus-visible:border-forest focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-coral/40"
              >
                <option value="">Choose a product...</option>
                {productOptions.map((name) => (
                  <option key={name} value={name}>
                    {name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <Label htmlFor={`${uid}-description`}>Customisation Description</Label>
            <Textarea
              id={`${uid}-description`}
              placeholder="Tell us about colours, sizes, engraved names, frame orientation, preferred finish, or occasion date..."
              value={form.description}
              onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))}
            />
          </div>

          {/* Image Upload Preview Zone */}
          <div>
            <Label>Reference Image Upload (Preview Only)</Label>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => handleFile(e.target.files?.[0] ?? null)}
            />

            {form.referenceImagePreview ? (
              <div className="flex items-center gap-4 rounded-2xl border border-forest/20 bg-cream/60 p-3">
                <img
                  src={form.referenceImagePreview}
                  alt="Uploaded reference preview"
                  className="h-20 w-20 rounded-xl object-cover border border-forest/15"
                />
                <div className="flex-1 min-w-0">
                  <p className="truncate text-sm font-semibold text-ink">
                    {form.referenceImageName}
                  </p>
                  <p className="mt-0.5 text-xs text-ink-muted">
                    Attached locally in browser preview
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    setForm((p) => ({
                      ...p,
                      referenceImageName: null,
                      referenceImagePreview: null,
                    }))
                  }
                  aria-label="Remove uploaded image"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-forest/20 bg-white text-ink hover:bg-coral hover:text-ink transition-colors"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                onDragOver={(e) => {
                  e.preventDefault();
                  setDragActive(true);
                }}
                onDragLeave={() => setDragActive(false)}
                onDrop={(e) => {
                  e.preventDefault();
                  setDragActive(false);
                  handleFile(e.dataTransfer.files?.[0] ?? null);
                }}
                className={cn(
                  "flex w-full flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed px-6 py-7 text-center transition-all duration-300",
                  dragActive
                    ? "border-coral bg-coral/10"
                    : "border-forest/25 bg-cream/40 hover:border-coral hover:bg-cream/80"
                )}
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-forest/10 text-forest">
                  <ImagePlus className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-ink">
                    Click to upload or drag a reference photo
                  </p>
                  <p className="mt-0.5 text-xs text-ink-muted">
                    JPG, PNG, or WEBP · Local browser preview only
                  </p>
                </div>
              </button>
            )}
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
            <p className="text-[11px] text-ink-muted">
              Frontend-only order enquiry interface. No server upload or payment.
            </p>
            <Button type="submit" variant="coral" size="lg" className="gap-2 shrink-0">
              Submit Order Enquiry
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        </motion.form>
      )}
    </AnimatePresence>
  );
}
