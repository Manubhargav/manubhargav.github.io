"use client";

import { motion } from "motion/react";
import { MARQUEE } from "@/lib/data";
import { BrandLogo } from "@/components/ui/brand-logo";

export function Marquee() {
  const items = MARQUEE;

  return (
    <section
      id="marquee"
      aria-label="Companies and institutions I have worked with"
      className="border-y border-border/50 py-12 md:py-16 bg-card/20"
    >
      <div className="section-shell">
        <div className="mb-8 text-center">
          <p className="text-[11px] uppercase tracking-[0.28em] text-muted-foreground/70 font-medium">
            Where I have worked and studied
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3 sm:gap-4">
          {items.map((item, index) => (
            <motion.a
              key={item.icon}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              title={`${item.label} (opens in new tab)`}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.45,
                delay: index * 0.05,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{
                y: -4,
                scale: 1.02,
                transition: { type: "spring", stiffness: 400, damping: 20 },
              }}
              whileTap={{ scale: 0.97 }}
              className="group relative flex flex-col items-center justify-center h-20 px-3 py-2 rounded-xl border border-border/60 bg-card/80 backdrop-blur-sm shadow-sm transition-all duration-300 hover:border-primary hover:shadow-lg hover:shadow-primary/10 hover:bg-card focus-visible:border-primary focus-visible:outline-none"
            >
              <BrandLogo
                name={item.icon}
                color
                className="h-7 w-auto max-w-[110px] overflow-visible text-[0.95rem] font-semibold transition-transform duration-300 group-hover:scale-105"
              />
              <span className="mt-1 text-[10px] tracking-wide text-muted-foreground/60 transition-colors duration-300 group-hover:text-primary/90 flex items-center gap-0.5">
                <span className="truncate max-w-[90px]">{item.label}</span>
                <span className="opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 text-[9px]" aria-hidden="true">
                  ↗
                </span>
              </span>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
