"use client";

import React, { useEffect, useRef, useState } from "react";
import { ensureGsapRegistered } from "@/lib/gsap";

export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState<string>("");
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const isFinePointer = window.matchMedia("(pointer: fine)").matches;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!isFinePointer || prefersReduced) return;

    setEnabled(true);
    document.body.classList.add("has-custom-cursor");

    const { gsap } = ensureGsapRegistered();
    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    const xDot = gsap.quickTo(dot, "x", { duration: 0.12, ease: "power3.out" });
    const yDot = gsap.quickTo(dot, "y", { duration: 0.12, ease: "power3.out" });
    const xRing = gsap.quickTo(ring, "x", { duration: 0.34, ease: "power3.out" });
    const yRing = gsap.quickTo(ring, "y", { duration: 0.34, ease: "power3.out" });

    let isHovering = false;

    const handleMove = (e: MouseEvent) => {
      xDot(e.clientX);
      yDot(e.clientY);
      xRing(e.clientX);
      yRing(e.clientY);
    };

    const handleOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      const cursorZone = target.closest("[data-cursor]") as HTMLElement | null;
      const interactive = target.closest("a, button, [role='button'], input, textarea, select");

      if (cursorZone) {
        const text = cursorZone.getAttribute("data-cursor") || "";
        setLabel(text);
        isHovering = true;
        gsap.to(ring, {
          scale: text ? 2.4 : 1.7,
          backgroundColor: text ? "#FF7F50" : "rgba(255, 127, 80, 0.16)",
          borderColor: "#FF7F50",
          duration: 0.25,
          ease: "power2.out",
        });
        gsap.to(dot, { opacity: text ? 0 : 1, duration: 0.2 });
      } else if (interactive) {
        setLabel("");
        if (!isHovering) {
          isHovering = true;
          gsap.to(ring, {
            scale: 1.55,
            backgroundColor: "rgba(255, 127, 80, 0.14)",
            borderColor: "#FF7F50",
            duration: 0.25,
          });
          gsap.to(dot, { opacity: 1, scale: 0.6, duration: 0.2 });
        }
      } else {
        setLabel("");
        isHovering = false;
        gsap.to(ring, {
          scale: 1,
          backgroundColor: "rgba(45, 73, 49, 0)",
          borderColor: "rgba(45, 73, 49, 0.45)",
          duration: 0.25,
        });
        gsap.to(dot, { opacity: 1, scale: 1, duration: 0.2 });
      }
    };

    const handleLeave = () => {
      gsap.to([dot, ring], { opacity: 0, duration: 0.2 });
    };

    const handleEnter = () => {
      gsap.to([dot, ring], { opacity: 1, duration: 0.2 });
    };

    window.addEventListener("mousemove", handleMove, { passive: true });
    document.addEventListener("mouseover", handleOver);
    document.addEventListener("mouseleave", handleLeave);
    document.addEventListener("mouseenter", handleEnter);

    return () => {
      document.body.classList.remove("has-custom-cursor");
      window.removeEventListener("mousemove", handleMove);
      document.removeEventListener("mouseover", handleOver);
      document.removeEventListener("mouseleave", handleLeave);
      document.removeEventListener("mouseenter", handleEnter);
    };
  }, []);

  if (!enabled) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[999] hidden md:block" aria-hidden="true">
      <div
        ref={ringRef}
        className="fixed left-0 top-0 -ml-4 -mt-4 flex h-8 w-8 items-center justify-center rounded-full border border-forest/45 transition-colors will-change-transform"
      >
        {label && (
          <span className="font-mono text-[5px] font-bold uppercase tracking-[0.1em] text-ink">
            {label}
          </span>
        )}
      </div>
      <div
        ref={dotRef}
        className="fixed left-0 top-0 -ml-1 -mt-1 h-2 w-2 rounded-full bg-coral will-change-transform"
      />
    </div>
  );
}
