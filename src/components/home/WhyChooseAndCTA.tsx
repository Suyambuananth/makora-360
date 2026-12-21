"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ScrollReveal, TextReveal } from "@/components/animations/Reveal";
import { useOrderDrawer } from "@/components/providers/OrderContext";
import { PROCESS_STEPS, WHY_CHOOSE_ITEMS } from "@/data/site";
import { ensureGsapRegistered } from "@/lib/gsap";

export function WhyChooseSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    const img = imgRef.current;
    if (!el) return;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const { gsap } = ensureGsapRegistered();
    const ctx = gsap.context(() => {
      if (img) {
        gsap.fromTo(
          img,
          { scale: 1.12, yPercent: -4 },
          {
            scale: 1,
            yPercent: 4,
            ease: "none",
            scrollTrigger: {
              trigger: el,
              start: "top bottom",
              end: "bottom top",
              scrub: 1,
            },
          }
        );
      }

      gsap.fromTo(
        ".why-item-row",
        { y: 22 },
        {
          y: 0,
          duration: 0.7,
          stagger: 0.09,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: ".why-list",
            start: "top 92%",
            once: true,
          },
        }
      );
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative bg-cream-light py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid gap-14 lg:grid-cols-12 lg:items-center">
          {/* Parallax Studio Image */}
          <div className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-[2rem] border border-forest/15 bg-cream aspect-[4/5] studio-shadow">
              <img
                ref={imgRef}
                src="/images/studio-3d-printer.jpg"
                alt="MAKORA 360 precision fabrication studio desk"
                className="h-full w-full object-cover will-change-transform"
              />
              <div className="absolute inset-x-4 bottom-4 rounded-2xl border border-cream/25 bg-forest/90 p-5 text-cream backdrop-blur-md">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-coral">
                  Studio Fleet
                </p>
                <p className="mt-1 font-display text-xl font-medium">
                  Powered by Creality & Elegoo Precision Systems
                </p>
                <Link
                  href="/equipment"
                  className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-cream hover:text-coral transition-colors"
                >
                  Inspect Our Equipment
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>

          {/* Right Editorial Pillar List */}
          <div className="lg:col-span-7 space-y-10">
            <div className="space-y-4">
              <Badge variant="outline">Why Choose MAKORA 360</Badge>
              <TextReveal className="font-display text-4xl sm:text-5xl font-medium leading-[1.04] tracking-[-0.025em] text-ink">
                Built with intention, <span className="italic text-forest">finished by hand.</span>
              </TextReveal>
            </div>

            <div className="why-list divide-y divide-forest/15 border-y border-forest/15">
              {WHY_CHOOSE_ITEMS.map((item) => (
                <div
                  key={item.number}
                  className="why-item-row grid gap-3 sm:grid-cols-12 py-6 items-start"
                >
                  <span className="sm:col-span-2 font-mono text-xs font-semibold tracking-[0.18em] text-coral">
                    {item.number}
                  </span>
                  <div className="sm:col-span-10 space-y-1.5">
                    <h3 className="font-display text-2xl font-medium text-ink">
                      {item.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-ink-muted max-w-xl">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 4-Step Studio Process */}
        <ScrollReveal className="mt-24 rounded-[2rem] border border-forest/12 bg-white p-8 sm:p-10 lg:p-12 studio-shadow-sm">
          <div className="mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-coral">
                From Idea to Object
              </p>
              <h3 className="mt-2 font-display text-3xl font-medium text-ink">
                How custom orders work
              </h3>
            </div>
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted">
              Simple 4-Step Flow
            </span>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {PROCESS_STEPS.map((s) => (
              <div key={s.step} className="space-y-3 border-t border-forest/15 pt-5">
                <span className="font-mono text-xs font-semibold text-coral">
                  STEP {s.step}
                </span>
                <h4 className="font-display text-xl font-medium text-ink">
                  {s.title}
                </h4>
                <p className="text-sm leading-relaxed text-ink-muted">
                  {s.description}
                </p>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

export function CustomOrderCTASection() {
  const { openOrderDrawer } = useOrderDrawer();

  return (
    <section className="relative bg-cream py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <ScrollReveal>
          <div className="relative overflow-hidden rounded-[2.5rem] bg-forest px-7 py-16 sm:px-14 sm:py-20 text-cream studio-shadow">
            {/* Subtle decorative coral arc */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full border-[26px] border-coral/20"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-20 left-1/3 h-64 w-64 rounded-full border border-cream/10"
            />

            <div className="relative z-10 grid gap-10 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-8 space-y-5">
                <Badge variant="outlineLight">Custom Order Studio</Badge>
                <h2 className="font-display text-4xl sm:text-5xl lg:text-[3.6rem] font-medium leading-[1.03] tracking-[-0.025em]">
                  Have a custom idea?{" "}
                  <span className="italic text-coral">Let&apos;s craft it together.</span>
                </h2>
                <p className="max-w-xl text-sm sm:text-base leading-relaxed text-cream/80">
                  Whether it is a one-of-a-kind 3D figurine, laser-engraved gift set,
                  larger gallery photo frame, or solid teak house name plate — send us
                  your brief and reference image directly from our order interface.
                </p>
              </div>

              <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3 lg:items-end">
                <Button
                  size="lg"
                  variant="coral"
                  onClick={() => openOrderDrawer({ designType: "customised" })}
                  className="gap-2 w-full sm:w-auto lg:w-full max-w-xs"
                >
                  <Sparkles className="h-4 w-4" />
                  Start Custom Order
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outlineLight"
                  className="gap-2 w-full sm:w-auto lg:w-full max-w-xs"
                >
                  <Link href="/services#custom-order">
                    Open Full Order Form
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
