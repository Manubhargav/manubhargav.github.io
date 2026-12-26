"use client";

import { motion } from "motion/react";
import { RollText } from "@/components/ui/roll-text";

function AboutLink({ href, children }: { href: string; children: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-baseline text-primary underline decoration-primary/30 underline-offset-4 transition-colors hover:decoration-primary"
    >
      <RollText text={children} />
      <span className="ml-1" aria-hidden="true">↗</span>
    </a>
  );
}

export function About() {
  return (
    <section id="about" className="relative border-y border-border/60 bg-card/35 py-20 md:py-28">
      <div className="section-shell grid gap-10 lg:grid-cols-[0.55fr_1.45fr] lg:gap-16">
        <motion.div
          initial={{ opacity: 0, x: -16 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="mb-3 text-[11px] uppercase tracking-[0.24em] text-primary">A little context</p>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground">Who am I?</h2>
          <span className="mt-5 block h-px w-16 bg-primary/60" aria-hidden="true" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-[68ch] border-l border-primary/40 pl-6 md:pl-9"
        >
          <p className="text-xl md:text-2xl font-medium leading-snug text-foreground">
            Hello! I&apos;m Manu.
          </p>
          <div className="mt-6 space-y-5 text-[15px] md:text-base leading-8 text-muted-foreground">
            <p>
              I&apos;m a front-end engineer at Amazon with a background in React,
              Angular, and TypeScript. I design responsive, user-friendly interfaces
              and work with the Python REST APIs behind them. Before Amazon, I built
              shared design systems at Splunk and enterprise platforms at Truist.
            </p>
            <p>
              I earned my master&apos;s in Computer Science from San Diego State
              University and completed Udacity&apos;s{" "}
              <AboutLink href="https://www.udacity.com/certificate/e/8efa0868-b5ee-11e7-b76c-d383aeec7474">
                Front-End Web Developer Nanodegree
              </AboutLink>
              . I enjoy the space where thoughtful design, solid engineering, and
              the web meet.
            </p>
            <p>
              Away from the keyboard, I&apos;m usually reading on{" "}
              <AboutLink href="https://medium.com/@manubhargav">Medium</AboutLink>,
              watching Silicon Valley or Top Gear, sipping lemon tea, or listening
              to Pink Floyd. I also enjoy learning from the{" "}
              <AboutLink href="https://stackexchange.com/users/6721461/manubhargav">
                Stack Overflow community
              </AboutLink>
              .
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
