"use client";

import { useEffect, useRef, useState, useMemo } from "react";
import Link from "next/link";
import { TIMELINE } from "@/lib/data";
import { cn } from "@/lib/utils";

// Logarithmic time scale mapping: gives early years natural breathing space
// while expanding recent dense career milestones proportionally.
function getLogProgress(year: number) {
  const base = 1990;
  const minLog = Math.log(1995 - base);
  const maxLog = Math.log(2025 - base);
  return (Math.log(Math.max(year, 1995) - base) - minLog) / (maxLog - minLog);
}

export function CareerTimeline() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  const timelineYears = useMemo(
    () => TIMELINE.map((t) => ({ year: t.year, logPos: getLogProgress(t.numericYear) })),
    []
  );

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let rafId = 0;

    const size = () => {
      if (reduced.matches) {
        section.style.height = "auto";
        track.style.transform = "none";
        return;
      }
      const travel = Math.max(track.scrollWidth - window.innerWidth, 0);
      section.style.height = `${travel + window.innerHeight}px`;
    };

    const onScroll = () => {
      if (reduced.matches) return;
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        const distance = section.offsetHeight - window.innerHeight;
        if (distance <= 0) return;
        const progress = Math.min(Math.max(-section.getBoundingClientRect().top / distance, 0), 1);
        const travel = Math.max(track.scrollWidth - window.innerWidth, 0);
        track.style.transform = `translate3d(${-progress * travel}px, 0, 0)`;
        const next = Math.round(progress * (TIMELINE.length - 1));
        setActive((current) => (current === next ? current : next));
      });
    };

    size();
    onScroll();
    const resizeObserver = new ResizeObserver(size);
    resizeObserver.observe(track);
    window.addEventListener("resize", size);
    window.addEventListener("scroll", onScroll, { passive: true });
    reduced.addEventListener("change", size);
    document.fonts?.ready?.then(size);

    return () => {
      resizeObserver.disconnect();
      window.removeEventListener("resize", size);
      window.removeEventListener("scroll", onScroll);
      reduced.removeEventListener("change", size);
      cancelAnimationFrame(rafId);
    };
  }, []);

  const jumpTo = (index: number) => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;
    setActive(index);

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      track.querySelectorAll("article")[index]?.scrollIntoView({ block: "nearest", inline: "center" });
      return;
    }

    const distance = section.offsetHeight - window.innerHeight;
    window.scrollTo({
      top: section.offsetTop + (index / (TIMELINE.length - 1)) * distance,
      behavior: "smooth",
    });
  };

  const currentLogPos = timelineYears[active]?.logPos ?? 0;

  return (
    <section ref={sectionRef} className="career-timeline relative" aria-label="Career timeline">
      <div className="career-sticky sticky top-0 h-[100svh] overflow-hidden flex flex-col justify-between">
        {/* Ambient subtle glow */}
        <div className="pointer-events-none absolute inset-0 opacity-40" aria-hidden="true">
          <div className="absolute left-1/2 top-1/2 size-[40rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/5 blur-3xl" />
        </div>

        {/* Top Header with Log-Scale Progression Bar */}
        <header className="relative z-20 border-b border-border/50 bg-background/90 backdrop-blur-md shrink-0">
          <div className="section-shell pb-3 pt-4 sm:pt-5">
            <div className="flex items-center justify-between gap-4">
              <Link
                href="/#experience"
                className="inline-flex items-center gap-2 text-xs font-medium text-muted-foreground transition-colors hover:text-primary"
              >
                <span aria-hidden="true">←</span> Back to portfolio
              </Link>
              <div className="flex items-center gap-3">
                <span className="text-[10px] uppercase tracking-wider text-primary font-mono bg-primary/10 px-2 py-0.5 rounded-full">
                  Log-scale time
                </span>
                <span className="text-[11px] tabular-nums text-muted-foreground font-mono">
                  {String(active + 1).padStart(2, "0")} / {String(TIMELINE.length).padStart(2, "0")}
                </span>
              </div>
            </div>

            <div className="mt-2 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
              <div>
                <h1 className="text-xl font-bold tracking-tight text-foreground sm:text-2xl">
                  Along the way
                </h1>
                <p className="text-xs text-muted-foreground">
                  A continuous progression of education, engineering roles, and skills acquired.
                </p>
              </div>
            </div>

            {/* Year selector pills */}
            <div className="no-scrollbar mt-3 flex items-center gap-1.5 overflow-x-auto pb-1" aria-label="Jump to milestone">
              {TIMELINE.map((chapter, index) => {
                const isSelected = active === index;
                return (
                  <button
                    key={chapter.year}
                    type="button"
                    onClick={() => jumpTo(index)}
                    aria-pressed={isSelected}
                    className={cn(
                      "shrink-0 rounded-full border px-3 py-1 text-[11px] font-mono transition-all duration-200",
                      isSelected
                        ? "border-primary bg-primary text-accent-foreground font-semibold shadow-sm shadow-primary/20 scale-105"
                        : "border-border text-muted-foreground hover:border-primary/60 hover:text-primary"
                    )}
                  >
                    {chapter.year}
                  </button>
                );
              })}
            </div>
          </div>
        </header>

        {/* Horizontal Card Track - NO internal vertical scroll on cards */}
        <div
          ref={trackRef}
          className="career-track flex flex-1 items-center gap-6 will-change-transform py-4 md:gap-10"
          style={{ paddingInline: "max(1.25rem, calc((100vw - 75rem) / 2))" }}
        >
          {TIMELINE.map((chapter, index) => {
            const isCurrent = active === index;
            return (
              <article
                key={chapter.year}
                aria-labelledby={`chapter-${chapter.year}`}
                className={cn(
                  "relative flex w-[88vw] max-w-[680px] shrink-0 flex-col rounded-2xl border bg-card/90 p-5 backdrop-blur-xl shadow-xl transition-all duration-300 sm:w-[72vw] md:p-8 lg:w-[50vw]",
                  isCurrent ? "border-primary/60 shadow-2xl shadow-primary/10" : "border-border/80"
                )}
              >
                {/* Header row */}
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <span className="text-[10px] uppercase tracking-[0.24em] text-primary font-semibold font-mono">
                      {chapter.kicker}
                    </span>
                    <p
                      id={`chapter-${chapter.year}`}
                      className="mt-1 text-4xl font-bold tracking-tighter text-foreground sm:text-5xl font-mono"
                    >
                      {chapter.year}
                    </p>
                  </div>
                  <div className="text-right">
                    <span className="rounded-full border border-border/80 bg-background/80 px-2.5 py-1 text-[10px] font-mono tabular-nums text-muted-foreground">
                      Step {index + 1} of {TIMELINE.length}
                    </span>
                  </div>
                </div>

                {/* Title & Narrative */}
                <h2 className="mt-4 text-lg font-semibold leading-snug text-foreground sm:text-xl">
                  {chapter.title}
                </h2>
                <p className="mt-2 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                  {chapter.summary}
                </p>

                {/* Events list (fits cleanly within card without vertical scroll) */}
                {chapter.events.length > 0 && (
                  <div className="mt-4 space-y-2.5 border-t border-border/60 pt-3">
                    {chapter.events.map((event) => (
                      <div
                        key={event.title + event.period}
                        className="rounded-xl border border-border/50 bg-background/60 p-3 sm:p-4"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <p className="text-[10px] uppercase tracking-wider text-primary font-mono font-medium">
                            {event.period}
                          </p>
                          <p className="text-[11px] text-muted-foreground truncate max-w-[200px]">
                            {event.place}
                          </p>
                        </div>
                        <h3 className="mt-1 text-xs font-semibold text-foreground sm:text-sm">
                          {event.title}
                        </h3>
                        <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground/90">
                          {event.description}
                        </p>
                      </div>
                    ))}
                  </div>
                )}

                {/* Sankey-style skill evolution stream for this milestone */}
                {chapter.skills && chapter.skills.length > 0 && (
                  <div className="mt-4 border-t border-border/40 pt-3">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                      <span className="text-[10px] uppercase tracking-wider text-primary font-mono">
                        Skills &amp; Tech Focus
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {chapter.skills.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-md border border-primary/20 bg-primary/5 px-2 py-0.5 text-[10px] font-mono text-foreground/90 transition-colors hover:border-primary/50"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </div>

        {/* Bottom Rail: Visual Log-Scale Timeline Progress Track */}
        <div className="relative z-20 border-t border-border/50 bg-background/90 backdrop-blur-md py-3 shrink-0">
          <div className="section-shell flex flex-col gap-2">
            <div className="flex items-center justify-between text-[10px] font-mono text-muted-foreground">
              <span>1995 (Origin)</span>
              <span className="text-primary font-semibold">
                {TIMELINE[active]?.year} — {TIMELINE[active]?.title}
              </span>
              <span>2024+ (Seattle / Amazon)</span>
            </div>

            {/* Continuous Log-Scale Bar with milestone notches */}
            <div className="relative h-2 w-full rounded-full bg-border/60 overflow-hidden">
              <div
                className="h-full bg-primary transition-all duration-300 ease-out"
                style={{ width: `${Math.max(currentLogPos * 100, 4)}%` }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
