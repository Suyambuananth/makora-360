"use client";

import React, { useEffect, useRef, useState } from "react";
import { ensureGsapRegistered } from "@/lib/gsap";

interface ScrollIndicatorProps {
  heroSelector?: string;
  targetId?: string;
}

export function ScrollIndicator({
  heroSelector = "#hero-section",
  targetId = "our-services",
}: ScrollIndicatorProps) {
  const containerRef = useRef<HTMLButtonElement>(null);
  const wheelRef = useRef<HTMLSpanElement>(null);
  const pulseDotRef = useRef<HTMLSpanElement>(null);
  const lineFillRef = useRef<HTMLSpanElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const [percent, setPercent] = useState(0);

  useEffect(() => {
    const container = containerRef.current;
    const wheel = wheelRef.current;
    const pulseDot = pulseDotRef.current;
    const lineFill = lineFillRef.current;
    const label = labelRef.current;
    if (!container || !wheel || !pulseDot || !lineFill || !label) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const { gsap, ScrollTrigger } = ensureGsapRegistered();

    if (prefersReduced) {
      const st = ScrollTrigger.create({
        trigger: document.documentElement,
        start: "top top",
        end: "bottom bottom",
        onUpdate: (self) => {
          setPercent(Math.round(self.progress * 100));
          gsap.set(lineFill, { scaleY: Math.max(0.12, self.progress) });
          gsap.set(pulseDot, { y: self.progress * 36 });
        },
      });
      return () => st.kill();
    }

    const ctx = gsap.context(() => {
      // Keep the moving mouse wheel dot & track point continuously visible (opacity always >= 0.85)
      gsap.to(wheel, {
        y: 10,
        duration: 1.05,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      gsap.to(pulseDot, {
        y: 36,
        scale: 1.12,
        duration: 1.35,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      gsap.to(label, {
        opacity: 0.78,
        duration: 1.2,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      // Gentle breathing vertical motion on the mouse capsule shell
      gsap.to(container.querySelector(".scroll-mouse-shell"), {
        y: 3,
        duration: 1.5,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      // Live page scroll progress tied to actual scroll position (Lenis synced)
      ScrollTrigger.create({
        trigger: document.documentElement,
        start: "top top",
        end: "bottom bottom",
        onUpdate: (self) => {
          const pct = Math.round(self.progress * 100);
          setPercent(pct);
          gsap.to(lineFill, {
            scaleY: Math.max(0.12, self.progress),
            duration: 0.16,
            overwrite: "auto",
            ease: "power2.out",
          });
        },
      });

      // Ensure indicator remains fully opaque & unclipped when hero enters/leaves viewport
      const heroEl = document.querySelector(heroSelector);
      if (heroEl) {
        ScrollTrigger.create({
          trigger: heroEl,
          start: "top top",
          end: "bottom top",
          onEnter: () => gsap.set(container, { opacity: 1, visibility: "visible" }),
          onEnterBack: () => gsap.set(container, { opacity: 1, visibility: "visible" }),
          onLeave: () => gsap.set(container, { opacity: 1, visibility: "visible" }),
          onLeaveBack: () => gsap.set(container, { opacity: 1, visibility: "visible" }),
        });
      }
    }, container);

    return () => ctx.revert();
  }, [heroSelector]);

  const handleClick = () => {
    const target = document.getElementById(targetId);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <button
      ref={containerRef}
      type="button"
      onClick={handleClick}
      aria-label="Scroll to explore our services"
      className="group relative z-20 mx-auto flex flex-col items-center gap-2.5 rounded-2xl px-4 py-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-coral"
      data-cursor="Scroll"
    >
      {/* Animated Mouse Capsule with high-contrast Forest Green border & Cream backing */}
      <span
        style={{ opacity: 1, visibility: "visible" }}
        className="scroll-mouse-shell relative flex h-10 w-6 items-start justify-center overflow-visible rounded-full border-2 border-forest bg-cream-light p-1 shadow-[0_2px_10px_rgba(27,36,29,0.22)] transition-colors duration-300 group-hover:border-coral"
      >
        <span
          ref={wheelRef}
          style={{ opacity: 1, visibility: "visible" }}
          className="relative z-10 block h-2.5 w-1.5 shrink-0 rounded-full border border-forest bg-coral shadow-[0_1px_2px_rgba(27,36,29,0.2)] will-change-transform"
        />
      </span>

      {/* Vertical track rail (no overflow-hidden so moving dot is never clipped) */}
      <span className="relative flex h-12 w-4 items-start justify-center overflow-visible">
        {/* Track bar */}
        <span
          aria-hidden="true"
          className="relative z-0 h-full w-[2.5px] overflow-hidden rounded-full bg-forest/25"
        >
          <span
            ref={lineFillRef}
            className="absolute inset-x-0 top-0 h-full origin-top rounded-full bg-forest will-change-transform"
            style={{ transform: "scaleY(0.12)" }}
          />
        </span>

        {/* High-contrast moving indicator point centered directly on the vertical track (mx-auto avoids GSAP transform conflict with -translate-x-1/2) */}
        <span
          ref={pulseDotRef}
          aria-hidden="true"
          style={{ opacity: 1, visibility: "visible" }}
          className="pointer-events-none absolute inset-x-0 top-0 z-20 mx-auto h-3 w-3 rounded-full border-2 border-forest bg-coral shadow-[0_0_0_2px_#F3EADB,0_2px_6px_rgba(27,36,29,0.28)] will-change-transform"
        />
      </span>

      {/* Caption + live scroll percentage pill */}
      <span className="flex items-center gap-2">
        <span
          ref={labelRef}
          className="font-mono text-[10px] font-semibold uppercase tracking-[0.24em] text-forest transition-colors group-hover:text-coral"
        >
          Scroll to Explore
        </span>
        {percent > 0 && (
          <span className="rounded-full bg-forest px-1.5 py-0.5 font-mono text-[9px] font-semibold tabular-nums text-cream shadow-sm">
            {percent}%
          </span>
        )}
      </span>
    </button>
  );
}
