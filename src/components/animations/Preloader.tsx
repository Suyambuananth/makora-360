"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { BrandLogo } from "@/components/layout/BrandLogo";

export function Preloader() {
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const alreadySeen = sessionStorage.getItem("makora-intro-seen");
    if (alreadySeen) {
      setVisible(false);
      return;
    }

    const start = performance.now();
    const duration = 1050;
    let frameId = 0;

    const step = (now: number) => {
      const elapsed = now - start;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);
      if (elapsed < duration) {
        frameId = requestAnimationFrame(step);
      } else {
        sessionStorage.setItem("makora-intro-seen", "1");
        setTimeout(() => setVisible(false), 180);
      }
    };

    frameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frameId);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="makora-preloader"
          initial={{ y: 0 }}
          exit={{ y: "-100%", transition: { duration: 0.72, ease: [0.76, 0, 0.24, 1] } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-between bg-forest px-8 py-12 text-cream"
          aria-hidden="true"
        >
          <div className="flex w-full max-w-6xl items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-cream/60">
            <span>MAKORA 360 Studio</span>
            <span>Bengaluru · Est. Craft</span>
          </div>

          <div className="flex flex-col items-center gap-6">
            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            >
              <BrandLogo variant="light" className="scale-125" />
            </motion.div>
            <p className="font-display text-lg italic text-cream/80">
              Turning Imagination into Reality.
            </p>
          </div>

          <div className="w-full max-w-xs">
            <div className="mb-2 flex justify-between font-mono text-[10px] uppercase tracking-[0.18em] text-cream/70">
              <span>Preparing Studio</span>
              <span>{progress}%</span>
            </div>
            <div className="h-[2px] w-full overflow-hidden rounded-full bg-cream/15">
              <motion.div
                className="h-full bg-coral"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
