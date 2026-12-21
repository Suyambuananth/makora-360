"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight, Instagram, Mail, MapPin, Phone, Clock } from "lucide-react";
import { BrandLogo } from "@/components/layout/BrandLogo";
import { Button } from "@/components/ui/button";
import { useOrderDrawer } from "@/components/providers/OrderContext";
import { SITE } from "@/data/site";

export function Footer() {
  const { openOrderDrawer } = useOrderDrawer();

  return (
    <footer
      id="contact"
      className="relative overflow-hidden bg-forest text-cream"
    >
      {/* Top editorial border line */}
      <div className="mx-auto max-w-7xl px-6 lg:px-8 pt-20 pb-14">
        <div className="grid gap-12 lg:grid-cols-12 pb-16 border-b border-cream/15">
          {/* Brand column */}
          <div className="lg:col-span-5 space-y-6">
            <BrandLogo variant="light" showTagline />
            <p className="max-w-sm font-display text-2xl leading-snug text-cream/95">
              Turning Imagination into Reality.
            </p>
            <p className="max-w-md text-sm leading-relaxed text-cream/70">
              Precision 3D printing, personalised drinkware, laser engraving, archival
              photo frames, and handcrafted wooden creations — fabricated in-house with
              Creality and Elegoo studio hardware.
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-3">
              <Button
                variant="coral"
                onClick={() => openOrderDrawer()}
                className="gap-2"
              >
                Start Custom Order
                <ArrowUpRight className="h-4 w-4" />
              </Button>
              <a
                href={`mailto:${SITE.email}`}
                className="inline-flex h-11 items-center gap-2 rounded-full border border-cream/25 px-5 text-sm font-medium text-cream transition-colors hover:border-coral hover:text-coral"
              >
                <Mail className="h-4 w-4" />
                {SITE.email}
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2 space-y-4">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-coral">
              Navigation
            </p>
            <ul className="space-y-3 text-sm text-cream/80">
              <li>
                <Link href="/" className="transition-colors hover:text-coral">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/products" className="transition-colors hover:text-coral">
                  Products
                </Link>
              </li>
              <li>
                <Link href="/services" className="transition-colors hover:text-coral">
                  Services & Orders
                </Link>
              </li>
              <li>
                <Link href="/equipment" className="transition-colors hover:text-coral">
                  Equipment
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-2 space-y-4">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-coral">
              Capabilities
            </p>
            <ul className="space-y-3 text-sm text-cream/80">
              <li>
                <Link href="/services#3d-printing" className="transition-colors hover:text-coral">
                  3D Model Printing
                </Link>
              </li>
              <li>
                <Link
                  href="/services#cup-bottle-printing"
                  className="transition-colors hover:text-coral"
                >
                  Cup & Bottle Printing
                </Link>
              </li>
              <li>
                <Link href="/services#photo-frames" className="transition-colors hover:text-coral">
                  Photo Frames
                </Link>
              </li>
              <li>
                <Link
                  href="/services#wooden-products"
                  className="transition-colors hover:text-coral"
                >
                  Wooden Products
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact details */}
          <div className="lg:col-span-3 space-y-4">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-coral">
              Studio Contact
            </p>
            <ul className="space-y-3.5 text-sm text-cream/80">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-coral" />
                <span>{SITE.location}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-coral" />
                <span>{SITE.phone}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Clock className="h-4 w-4 shrink-0 text-coral" />
                <span>{SITE.hours}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Instagram className="h-4 w-4 shrink-0 text-coral" />
                <span>{SITE.instagram}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Oversized Editorial Wordmark */}
        <div className="pt-10 pb-6 overflow-hidden select-none">
          <div className="font-display text-[clamp(3.6rem,13vw,11rem)] font-medium leading-[0.86] tracking-[-0.04em] text-cream/10">
            MAKORA <span className="italic text-coral/40">360</span>
          </div>
        </div>

        {/* Bottom line */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-cream/10 pt-6 font-mono text-[10px] uppercase tracking-[0.16em] text-cream/55">
          <span>© 2026 MAKORA 360. All rights reserved.</span>
          <span>Creality · Elegoo · Laser · Framing · Woodcraft</span>
        </div>
      </div>
    </footer>
  );
}
