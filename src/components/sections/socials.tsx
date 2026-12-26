"use client";

import { useRef } from "react";
import { motion } from "motion/react";
import { SOCIALS } from "@/lib/data";
import { BrandLogo } from "@/components/ui/brand-logo";

export function Socials() {
  const ref = useRef<HTMLDivElement>(null);

  return (
    <section ref={ref} id="socials" className="py-20 md:py-24 relative overflow-hidden">
      <div className="section-shell">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.7 }}
          className="mb-12 text-center"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">Socials</h2>
        </motion.div>

        {/* Brick layout: 3 top row + 2 centered bottom */}
        <div className="grid grid-cols-2 md:grid-cols-12 gap-4">
          {SOCIALS.map((social, i) => (
            <motion.a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.5, delay: i * 0.07 }}
              whileHover={{ y: -3 }}
              className={`group flex items-center gap-3.5 rounded-xl border border-border/60 bg-card/50 px-5 py-4 hover:border-primary/40 hover:bg-card transition-all duration-300 ${
                i < 3
                  ? "col-span-2 md:col-span-4"
                  : i === 3
                    ? "col-span-1 md:col-span-4 md:col-start-3"
                    : "col-span-1 md:col-span-4"
              }`}
            >
              <BrandLogo
                name={social.icon}
                className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors duration-300"
              />
              <span className="min-w-0 flex-1">
                <span className="block text-sm font-medium text-foreground">
                  {social.label}
                </span>
                <span className="block truncate text-xs text-muted-foreground/70">
                  {social.handle}
                </span>
              </span>
              <span className="text-muted-foreground/40 group-hover:text-primary group-hover:translate-x-0.5 transition-all duration-300 text-sm">
                →
              </span>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
