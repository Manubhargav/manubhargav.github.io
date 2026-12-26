"use client";

import type { CSSProperties } from "react";
import { PROJECTS } from "@/lib/data";
import { ProjectImage } from "@/components/ui/project-image";
import { RollText } from "@/components/ui/roll-text";

function ExternalIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M7 17L17 7" />
      <path d="M8 7h9v9" />
    </svg>
  );
}

export function Work() {
  return (
    <section id="work" className="relative py-20 md:py-28">
      <div className="section-shell">
        <div className="mb-14 md:mb-16">
          <p className="mb-3 text-[11px] uppercase tracking-[0.24em] text-primary font-semibold">Selected builds</p>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground">Work</h2>
        </div>

        {PROJECTS.map((project, index) => (
          <article
            key={project.id}
            className="relative mb-24 grid grid-cols-1 gap-8 last:mb-0 lg:grid-cols-3 xl:mb-36 xl:gap-10"
          >
            {/* Left Column: Framer-style shader / gradient mesh panel, participates in sticky flow */}
            <div className="lg:col-span-1">
              <div className="xl:sticky xl:top-28">
                <div className="relative overflow-hidden rounded-2xl border border-border/80 bg-card/80 p-6 backdrop-blur-xl shadow-xl transition-all duration-300 hover:border-primary/50 sm:p-7">
                  {/* Subtle shader glow meshes */}
                  <div
                    className="pointer-events-none absolute -right-16 -top-16 size-48 rounded-full bg-primary/20 blur-3xl"
                    aria-hidden="true"
                  />
                  <div
                    className="pointer-events-none absolute -bottom-16 -left-16 size-48 rounded-full bg-accent/15 blur-3xl"
                    aria-hidden="true"
                  />
                  <div
                    className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent opacity-70"
                    aria-hidden="true"
                  />
                  {/* Specular top border shimmer line */}
                  <div
                    className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent"
                    aria-hidden="true"
                  />

                  {/* Project index & kicker */}
                  <div className="relative mb-4 flex items-center justify-between">
                    <span className="font-mono text-xs font-semibold tracking-wider text-primary">
                      {String(index + 1).padStart(2, "0")} / {String(PROJECTS.length).padStart(2, "0")}
                    </span>
                    <span className="rounded-full border border-primary/30 bg-primary/10 px-2.5 py-0.5 text-[10px] uppercase tracking-wider text-primary">
                      {project.shots.length} screens
                    </span>
                  </div>

                  <h3 className="relative text-2xl font-bold tracking-tight text-foreground">
                    {project.title}
                  </h3>
                  <p className="relative mt-1 text-sm font-medium text-primary">
                    {project.subtitle}
                  </p>
                  <p className="relative mt-4 text-sm leading-relaxed text-muted-foreground">
                    {project.description}
                  </p>

                  <div className="relative mt-6 flex flex-wrap gap-1.5">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="rounded-md border border-border/70 bg-background/60 px-2.5 py-1 text-xs text-muted-foreground backdrop-blur-xs transition-colors hover:border-primary/40 hover:text-foreground"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="relative mt-7 flex items-center gap-3">
                    <a
                      href={project.repo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center rounded-lg border border-border bg-background/80 px-4 py-2.5 text-xs font-medium text-foreground transition-all duration-300 hover:border-primary/60 hover:bg-card hover:shadow-sm"
                    >
                      <RollText text="View on GitHub" />
                    </a>
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg bg-primary/10 border border-primary/30 px-4 py-2.5 text-xs font-semibold text-primary transition-all duration-300 hover:bg-primary hover:text-accent-foreground hover:shadow-md"
                    >
                      <RollText text="Live Demo" />
                      <ExternalIcon />
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Stacked preview cards */}
            <div className="group relative lg:col-span-2">
              {/* One action pill per project on top right of the cards area.
                  Removed xl:sticky so it never stays awkwardly fixed while scrolling down. */}
              <span className="pointer-events-none absolute right-4 top-4 z-30 ml-auto inline-flex w-fit items-center gap-2 rounded-full bg-primary px-4 py-2 text-xs font-semibold text-accent-foreground shadow-lg transition-all duration-300 opacity-100 xl:translate-y-2 xl:opacity-0 xl:group-hover:translate-y-0 xl:group-hover:opacity-100">
                <RollText text="View live site" />
                <ExternalIcon />
              </span>

              {project.shots.map((shot, j) => (
                <a
                  key={shot.src}
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${project.title}: ${shot.caption}. View live site`}
                  className={`group/card relative top-0 mb-8 block cursor-pointer overflow-hidden rounded-2xl border border-border bg-card shadow-xl transition-all duration-500 last:mb-0 hover:border-primary/70 hover:shadow-2xl hover:shadow-primary/5 xl:sticky xl:top-[var(--stack-top)] xl:mb-[38vh] ${j > 0 ? "hidden xl:block" : ""}`}
                  style={{ "--stack-top": `calc(7rem + ${j * 2.5}rem)`, zIndex: j + 1 } as CSSProperties}
                >
                  <div className="relative aspect-[16/10]">
                    <ProjectImage
                      src={shot.src}
                      alt={shot.caption}
                      className="h-full w-full"
                      imgClassName="duration-700 group-hover/card:scale-[1.015]"
                    />
                  </div>
                  <div className="flex items-center justify-between border-t border-border/50 px-4 py-3 sm:px-5 bg-card/60 backdrop-blur-xs">
                    <p className="text-[10px] uppercase tracking-widest text-muted-foreground sm:text-xs">
                      {shot.caption}
                    </p>
                    <span className="inline-flex items-center gap-1 text-[10px] uppercase tracking-widest text-primary/80 font-medium">
                      Open <span aria-hidden="true">↗</span>
                    </span>
                  </div>
                </a>
              ))}
              <div className="hidden h-[24vh] xl:block" aria-hidden="true" />
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
