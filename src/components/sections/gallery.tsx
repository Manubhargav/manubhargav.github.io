"use client";

import { useEffect, useRef } from "react";
import { GALLERY } from "@/lib/data";
import { ProjectImage } from "@/components/ui/project-image";

/**
 * landonorris-style horizontal scroll driven by vertical scrollbar.
 * Sparse masonry row with occasional standalone captions.
 * Section height == horizontal travel (no dead whitespace).
 */
export function Gallery() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;

    const size = () => {
      const travel = Math.max(track.scrollWidth - window.innerWidth, 0);
      section.style.height = `${travel + window.innerHeight}px`;
    };
    size();
    window.addEventListener("resize", size);

    let rafId: number;
    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        const rect = section.getBoundingClientRect();
        const vh = window.innerHeight;
        const scrollDistance = section.offsetHeight - vh;
        const scrolled = -rect.top;
        const progress = Math.min(Math.max(scrolled / scrollDistance, 0), 1);
        const maxTranslate = track.scrollWidth - window.innerWidth;
        track.style.transform = `translateX(${-progress * maxTranslate}px)`;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", size);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section ref={sectionRef} id="gallery" className="relative">
      <div className="sticky top-0 h-screen overflow-hidden flex items-center">
        <div
          ref={trackRef}
          className="flex items-center gap-16 md:gap-28 pl-[8vw] will-change-transform"
          style={{ width: "max-content" }}
        >
          {GALLERY.map((item, i) => {
            // Standalone caption moment
            if (!("src" in item) || !item.src) {
              return (
                <p
                  key={item.id}
                  className="shrink-0 w-[60vw] md:w-[24vw] text-lg md:text-xl text-muted-foreground leading-relaxed"
                  style={{ transform: `translateY(${i % 2 ? 6 : -6}vh)` }}
                >
                  {"note" in item ? item.note : ""}
                </p>
              );
            }
            const tall = "tall" in item ? item.tall : false;
            const width = tall ? "w-[80vw] md:w-[36vw]" : "w-[70vw] md:w-[30vw]";
            const offsets = [-5, 4, -2, 5];
            const yOff = offsets[i % offsets.length];
            return (
              <figure
                key={item.id}
                className={`shrink-0 ${width} flex flex-col`}
                style={{ transform: `translateY(${yOff}vh)` }}
              >
                <div className="relative aspect-[16/10] rounded-xl overflow-hidden border border-border/50 shadow-lg">
                  <ProjectImage src={item.src} alt={item.caption} className="w-full h-full object-cover" />
                </div>
                <figcaption className="mt-2 text-[11px] uppercase tracking-widest text-muted-foreground/70 text-center">
                  {item.caption}
                </figcaption>
              </figure>
            );
          })}
          <div className="shrink-0 w-[20vw]" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
