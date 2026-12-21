import React from "react";
import { cn } from "@/lib/utils";

interface BrandLogoProps {
  variant?: "dark" | "light";
  className?: string;
  showTagline?: boolean;
}

export function BrandLogo({
  variant = "dark",
  className,
  showTagline = false,
}: BrandLogoProps) {
  const isLight = variant === "light";

  return (
    <span className={cn("inline-flex items-center gap-3 select-none", className)}>
      <svg
        width="34"
        height="34"
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        {/* Outer 360 precision ring */}
        <circle
          cx="20"
          cy="20"
          r="17"
          stroke={isLight ? "#F3EADB" : "#2D4931"}
          strokeWidth="1.5"
          strokeOpacity="0.35"
        />
        {/* Active 360 coral arc */}
        <path
          d="M20 3 A17 17 0 0 1 36.2 25.1"
          stroke="#FF7F50"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        {/* Sculptural M monolith */}
        <path
          d="M11.5 27.5 V13.5 L20 21.5 L28.5 13.5 V27.5"
          stroke={isLight ? "#F3EADB" : "#2D4931"}
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Center fabrication dot */}
        <circle cx="20" cy="27.5" r="2" fill="#FF7F50" />
      </svg>

      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "font-sans text-[15px] font-bold tracking-[0.18em] uppercase",
            isLight ? "text-cream" : "text-ink"
          )}
        >
          MAKORA <span className="text-coral">360</span>
        </span>
        {showTagline && (
          <span
            className={cn(
              "mt-1 font-mono text-[9px] tracking-[0.16em] uppercase",
              isLight ? "text-cream/65" : "text-ink-muted"
            )}
          >
            Creative Fabrication Studio
          </span>
        )}
      </span>
    </span>
  );
}
