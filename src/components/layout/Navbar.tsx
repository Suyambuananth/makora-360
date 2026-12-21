"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { BrandLogo } from "@/components/layout/BrandLogo";
import { Button } from "@/components/ui/button";
import { useOrderDrawer } from "@/components/providers/OrderContext";
import { NAV_LINKS } from "@/data/site";
import { cn } from "@/lib/utils";

export function Navbar() {
  const pathname = usePathname();
  const { openOrderDrawer } = useOrderDrawer();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    if (href.startsWith("/#")) return false;
    return pathname.startsWith(href);
  };

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-500",
          scrolled
            ? "py-3"
            : "py-5"
        )}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div
            className={cn(
              "flex items-center justify-between rounded-full border px-4 py-2.5 sm:px-6 transition-all duration-500",
              scrolled
                ? "border-forest/15 bg-cream-light/90 backdrop-blur-md studio-shadow-sm"
                : "border-forest/10 bg-cream/70 backdrop-blur-sm"
            )}
          >
            <Link href="/" className="focus:outline-none" aria-label="MAKORA 360 Home">
              <BrandLogo />
            </Link>

            <nav
              aria-label="Primary navigation"
              className="hidden lg:flex items-center gap-1"
            >
              {NAV_LINKS.map((link) => {
                const active = isActive(link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={cn(
                      "relative rounded-full px-4 py-2 text-[13px] font-medium tracking-tight transition-colors duration-300",
                      active
                        ? "text-forest"
                        : "text-ink/75 hover:text-forest"
                    )}
                  >
                    {active && (
                      <motion.span
                        layoutId="nav-active-pill"
                        transition={{ type: "spring", stiffness: 360, damping: 30 }}
                        className="absolute inset-0 -z-10 rounded-full bg-forest/10"
                      />
                    )}
                    {link.label}
                  </Link>
                );
              })}
            </nav>

            <div className="flex items-center gap-2">
              <Button
                variant="coral"
                size="sm"
                onClick={() => openOrderDrawer()}
                className="hidden sm:inline-flex gap-1.5 px-5"
                data-cursor="Order"
              >
                Order Now
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Button>

              <button
                type="button"
                aria-label={mobileOpen ? "Close menu" : "Open menu"}
                aria-expanded={mobileOpen}
                onClick={() => setMobileOpen((prev) => !prev)}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-forest/20 bg-white/70 text-ink transition-colors hover:bg-forest hover:text-cream lg:hidden"
              >
                {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-0 top-0 z-40 flex min-h-[100dvh] flex-col justify-between bg-forest px-6 pb-10 pt-28 text-cream lg:hidden"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col gap-2">
              {NAV_LINKS.map((link, idx) => {
                const active = isActive(link.href);
                return (
                  <motion.div
                    key={link.href}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 * idx, duration: 0.35 }}
                  >
                    <Link
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className={cn(
                        "flex items-center justify-between border-b border-cream/12 py-4 font-display text-3xl font-medium tracking-tight transition-colors",
                        active ? "text-coral" : "text-cream hover:text-coral"
                      )}
                    >
                      <span>{link.label}</span>
                      <span className="font-mono text-xs text-cream/45">
                        0{idx + 1}
                      </span>
                    </Link>
                  </motion.div>
                );
              })}
            </nav>

            <div className="space-y-4">
              <Button
                variant="coral"
                size="lg"
                onClick={() => {
                  setMobileOpen(false);
                  openOrderDrawer();
                }}
                className="w-full"
              >
                Order Now — Custom Enquiry
                <ArrowUpRight className="h-4 w-4" />
              </Button>
              <p className="text-center font-mono text-[10px] uppercase tracking-[0.2em] text-cream/60">
                Turning Imagination into Reality
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
