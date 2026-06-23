"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ROADMAP_PHASES } from "@/lib/content";
import { registerGSAP, prefersReducedMotion, staggerDelay } from "@/lib/animations";
import { clsx } from "clsx";

export function Roadmap() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    registerGSAP();
    const section = sectionRef.current;
    if (!section || prefersReducedMotion()) return;

    const cards = section.querySelectorAll(".roadmap-card");

    gsap.fromTo(
      cards,
      { x: (i) => (i % 2 === 0 ? -60 : 60), opacity: 0 },
      {
        x: 0,
        opacity: 1,
        duration: 0.6,
        stagger: staggerDelay,
        ease: "power2.out",
        immediateRender: false,
        scrollTrigger: {
          trigger: section,
          start: "top 80%",
        },
      }
    );

    return () => {
      ScrollTrigger.getAll().forEach((t) => {
        if (t.trigger === section) t.kill();
      });
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="section-padding relative z-10 section-surface"
    >
      <div className="section-container">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-heading text-3xl font-bold md:text-4xl lg:text-5xl">
            Building in Phases
          </h2>
          <p className="mt-6 text-base leading-relaxed text-text-secondary md:text-lg">
            RAXUS is building deliberately across five phases, from pilot properties
            to becoming the premier global platform for African real estate
            tokenization.
          </p>
        </div>

        <div className="relative mx-auto mt-16 max-w-2xl">
          <div className="absolute bottom-0 left-6 top-0 w-0.5 bg-border md:left-1/2 md:-translate-x-px" />
          <div className="space-y-12">
            {ROADMAP_PHASES.map((phase, i) => (
              <div
                key={phase.phase}
                className={clsx(
                  "roadmap-card relative pl-16 md:pl-0",
                  i % 2 === 0 ? "md:pr-[55%] md:text-right" : "md:pl-[55%]"
                )}
              >
                <div
                  className={clsx(
                    "absolute left-4 top-2 z-10 flex h-5 w-5 items-center justify-center rounded-full border-2 md:left-1/2 md:-translate-x-1/2",
                    phase.status === "active"
                      ? "border-accent bg-accent"
                      : "border-border bg-bg-card"
                  )}
                />
                <div
                  className={clsx(
                    "relative z-10 rounded-card border p-6 transition-all duration-300",
                    phase.status === "active"
                      ? "roadmap-active"
                      : phase.status === "future"
                        ? "border-dashed border-border bg-bg-card opacity-70"
                        : "border-border bg-bg-card opacity-50"
                  )}
                >
                  <span className="text-xs font-semibold uppercase tracking-wider text-accent">
                    Phase {phase.phase}
                  </span>
                  <h3 className="mt-2 font-heading text-lg font-bold">
                    {phase.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                    {phase.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
