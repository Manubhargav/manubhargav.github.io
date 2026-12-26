"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import { HERO } from "@/lib/data";
import { ProjectImage } from "@/components/ui/project-image";
import { RollText } from "@/components/ui/roll-text";

const CHARS = HERO.name.split("");
// M (index 0) and S (index 5) stay; everything else folds away
const KEEP = new Set([0, 5]);
const FOLD_ORDER = CHARS.map((_, i) => i).filter((i) => !KEEP.has(i));

function FoldChar({
  char,
  progress,
  foldPos,
  initialWidth,
  keep,
}: {
  char: string;
  progress: MotionValue<number>;
  foldPos: number;
  initialWidth: number;
  keep: boolean;
}) {
  // Near-simultaneous collapse: every letter shrinks over almost the same
  // window (tiny stagger) so no readable "half-name" state ever shows.
  const start = foldPos * 0.02;
  const end = Math.min(start + 0.6, 1);
  const mid1 = start + (end - start) * 0.4;
  const mid2 = start + (end - start) * 0.75;

  // Smooth ease-out fold: collapse + 3D page-turn, then vanish
  const scaleX = useTransform(progress, [start, mid1, mid2, end], [1, 0.7, 0.25, 0]);
  const rotateY = useTransform(progress, [start, mid1, mid2, end], [0, -35, -70, -90]);
  const opacity = useTransform(progress, [start, mid1, mid2, end], [1, 0.85, 0.4, 0]);
  const width = useTransform(
    progress,
    [start, mid1, mid2, end],
    [initialWidth, initialWidth * 0.6, initialWidth * 0.2, 0]
  );

  if (keep || initialWidth === 0) {
    return (
      <span
        className="inline-block whitespace-pre"
        style={keep && initialWidth ? { width: initialWidth } : undefined}
      >
        {char}
      </span>
    );
  }

  return (
    <motion.span
      style={{
        scaleX,
        rotateY,
        opacity,
        width,
        display: "inline-block",
        overflow: "hidden",
        transformOrigin: "left center",
        transformPerspective: 600,
      }}
      className="whitespace-pre"
    >
      {char}
    </motion.span>
  );
}

export function Hero() {
  const progress = useMotionValue(0);
  // Smoothed scroll progress for a buttery, Anthropic-like scrub
  const smooth = useSpring(progress, { stiffness: 140, damping: 26, mass: 0.5 });
  const headingRef = useRef<HTMLHeadingElement>(null);
  const [widths, setWidths] = useState<number[]>([]);

  useEffect(() => {
    let rafId: number;
    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        const p = Math.min(Math.max(window.scrollY / 50, 0), 1);
        progress.set(p);
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(rafId);
    };
  }, [progress]);

  useLayoutEffect(() => {
    if (!headingRef.current) return;
    const spans = headingRef.current.querySelectorAll("span");
    setWidths(Array.from(spans).map((s) => s.offsetWidth));
  }, []);

  return (
    <section
      id="intro"
      className="relative min-h-[100svh] flex items-center pt-16 pb-12 overflow-hidden"
    >
      <div className="section-shell grid lg:grid-cols-[1.1fr_1fr] gap-12 items-center">
        <div className="flex flex-col gap-5 sm:gap-6 min-w-0">
          <div className="relative h-[6.5rem] sm:h-[8rem] md:h-[12rem] flex items-center overflow-visible">
            <h1
              ref={headingRef}
              aria-label={HERO.name}
              className="text-[clamp(1.4rem,7.5vw,3.75rem)] font-bold tracking-tight text-foreground whitespace-nowrap flex leading-[1.3] py-2"
            >
              {CHARS.map((char, i) => {
                const keep = KEEP.has(i);
                const foldPos = keep ? -1 : FOLD_ORDER.indexOf(i);
                return (
                  <FoldChar
                    key={i}
                    char={char}
                    progress={smooth}
                    foldPos={foldPos}
                    initialWidth={widths[i] || 0}
                    keep={keep}
                  />
                );
              })}
            </h1>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="text-lg sm:text-xl text-primary font-medium"
          >
            {HERO.role}
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="text-base sm:text-lg text-muted-foreground leading-relaxed max-w-xl"
          >
            {HERO.tagline}
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="mt-3 sm:mt-4 flex flex-wrap gap-3 sm:gap-4"
          >
            <a
              href={HERO.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center justify-center whitespace-nowrap rounded-md bg-primary px-4 sm:px-6 py-3 text-sm sm:text-base text-accent-foreground font-medium hover:bg-primary-hover transition-colors hover:scale-[1.02]"
            >
              <RollText text="View Resume" />
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="ml-2" aria-hidden="true">
                <path d="M7 17L17 7" />
                <path d="M8 7h9v9" />
              </svg>
            </a>
            <a
              href="#work"
              className="inline-flex shrink-0 items-center justify-center whitespace-nowrap rounded-md border border-border px-4 sm:px-6 py-3 text-sm sm:text-base text-foreground hover:bg-card transition-colors hover:scale-[1.02]"
            >
              <RollText text="View Work" />
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="relative hidden lg:flex justify-center"
        >
          <div className="absolute -inset-6 rounded-full bg-primary/5 blur-3xl" />
          <ProjectImage
            src="/img/Manu_Potrait.jpg"
            alt="Manu Srirangarajan portrait"
            eager
            className="h-[520px] w-[520px] !rounded-full border border-border shadow-2xl hover:scale-105 transition-transform duration-500"
          />
        </motion.div>
      </div>
    </section>
  );
}
