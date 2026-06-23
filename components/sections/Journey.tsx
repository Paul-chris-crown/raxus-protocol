"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { JOURNEY_STEPS } from "@/lib/content";
import { TimelineNode } from "@/components/ui/TimelineNode";
import { registerGSAP, prefersReducedMotion } from "@/lib/animations";

export function Journey() {
  const sectionRef = useRef<HTMLElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    registerGSAP();
    const section = sectionRef.current;
    const line = lineRef.current;
    if (!section || !line || prefersReducedMotion()) return;

    gsap.fromTo(
      line,
      { scaleX: 0 },
      {
        scaleX: 1,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top 70%",
          end: "bottom 60%",
          scrub: true,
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
    <section ref={sectionRef} className="section-padding relative z-10 section-surface">
      <div className="section-container">
        <h2 className="text-center font-heading text-3xl font-bold md:text-4xl lg:text-5xl">
          Your Journey with RAXUS
        </h2>
        <div className="relative mt-16">
          <div
            ref={lineRef}
            className="absolute left-0 right-0 top-6 hidden h-0.5 origin-left bg-gradient-to-r from-primary via-accent to-primary md:block"
          />
          <div className="grid gap-12 md:grid-cols-5 md:gap-4">
            {JOURNEY_STEPS.map((step, i) => (
              <TimelineNode
                key={step.step}
                step={step.step}
                title={step.title}
                description={step.description}
                active={i === 0}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
