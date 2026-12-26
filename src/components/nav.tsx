"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { motion } from "motion/react";
import {
  BriefcaseBusiness,
  FolderKanban,
  Home,
  Images,
  Mail,
  UserRound,
  type LucideIcon,
} from "lucide-react";

const SECTIONS = [
  { id: "intro", label: "Intro" },
  { id: "about", label: "About" },
  { id: "work", label: "Work" },
  { id: "experience", label: "Experience" },
  { id: "gallery", label: "Gallery" },
  { id: "socials", label: "Socials" },
  { id: "contact", label: "Contact" },
];

const MOBILE_SECTIONS: Array<{ id: string; label: string; icon: LucideIcon }> = [
  { id: "intro", label: "Home", icon: Home },
  { id: "about", label: "About", icon: UserRound },
  { id: "work", label: "Work", icon: FolderKanban },
  { id: "experience", label: "Career", icon: BriefcaseBusiness },
  { id: "gallery", label: "Moments", icon: Images },
  { id: "contact", label: "Contact", icon: Mail },
];

function useActiveSection() {
  const [active, setActive] = useState("intro");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-30% 0px -60% 0px", threshold: 0 }
    );
    for (const s of SECTIONS) {
      const el = document.getElementById(s.id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, []);

  return active;
}

export function Nav() {
  const active = useActiveSection();

  return (
    <nav
      aria-label="Section navigation"
      className="fixed left-5 top-1/2 -translate-y-1/2 z-40 hidden 2xl:flex flex-col gap-0.5"
    >
      {SECTIONS.map((s) => {
        const isActive = active === s.id;
        return (
          <a
            key={s.id}
            href={`#${s.id}`}
            aria-current={isActive ? "location" : undefined}
            className="group flex items-center gap-2.5 py-1.5 pr-2 rounded-md transition-colors"
          >
            <span
              className={cn(
                "block h-px transition-all duration-300",
                isActive
                  ? "w-8 bg-primary"
                  : "w-4 bg-border group-hover:w-6 group-hover:bg-muted"
              )}
            />
            <span
              className={cn(
                "text-[11px] tracking-wide whitespace-nowrap transition-all duration-300",
                isActive
                  ? "text-primary font-semibold opacity-100"
                  : "text-muted-foreground opacity-60 group-hover:opacity-100"
              )}
            >
              {s.label}
            </span>
          </a>
        );
      })}
    </nav>
  );
}

export function MobileNav() {
  const active = useActiveSection();

  return (
    <nav
      aria-label="Mobile navigation"
      className="fixed bottom-[max(0.75rem,env(safe-area-inset-bottom))] left-1/2 -translate-x-1/2 z-40 flex w-[calc(100%-1.5rem)] max-w-md items-center gap-0.5 rounded-2xl border border-border/80 bg-card/90 p-1.5 shadow-[0_12px_36px_-12px_rgba(0,0,0,0.45)] backdrop-blur-xl 2xl:hidden"
    >
      {MOBILE_SECTIONS.map(({ id, label, icon: Icon }) => {
        const isActive = active === id;
        return (
          <a
            key={id}
            href={`#${id}`}
            aria-current={isActive ? "location" : undefined}
            className={cn(
              "relative flex min-w-0 flex-1 flex-col items-center justify-center gap-1 rounded-xl px-1 py-2 text-[9px] font-medium transition-colors",
              isActive ? "text-primary" : "text-muted-foreground hover:text-foreground"
            )}
          >
            {isActive && (
              <motion.span
                layoutId="mobile-active-section"
                className="absolute inset-0 -z-10 rounded-xl bg-primary/10"
                transition={{ type: "spring", stiffness: 380, damping: 32 }}
              />
            )}
            <Icon className="size-[18px]" strokeWidth={1.8} aria-hidden="true" />
            <span className="truncate max-w-full">{label}</span>
          </a>
        );
      })}
    </nav>
  );
}
