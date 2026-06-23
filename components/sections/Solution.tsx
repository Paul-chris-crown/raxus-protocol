"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SOLUTIONS } from "@/lib/content";
import { registerGSAP, prefersReducedMotion } from "@/lib/animations";
import { clsx } from "clsx";

export function Solution() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    registerGSAP();
    const section = sectionRef.current;
    if (!section) return;

    const features = section.querySelectorAll(".solution-feature");

    if (prefersReducedMotion()) {
      gsap.set(features, { opacity: 1, y: 0 });
      return;
    }

    features.forEach((feature, i) => {
      ScrollTrigger.create({
        trigger: feature,
        start: "top center",
        end: "bottom center",
        onEnter: () => setActiveIndex(i),
        onEnterBack: () => setActiveIndex(i),
      });

      gsap.fromTo(
        feature,
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          ease: "power2.out",
          immediateRender: false,
          scrollTrigger: {
            trigger: feature,
            start: "top 85%",
          },
        }
      );
    });

    return () => {
      ScrollTrigger.getAll().forEach((t) => {
        if (section.contains(t.trigger as Node)) t.kill();
      });
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="section-padding relative z-10 bg-bg-dark"
    >
      <div className="section-container">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <h2 className="font-heading text-3xl font-bold md:text-4xl lg:text-5xl">
              RAXUS Solves Each One
            </h2>
            <p className="mt-4 text-base leading-relaxed text-text-secondary md:text-lg">
              By denominating investments in USD and providing an inbuilt off-ramping
              system, RAXUS mitigates currency risk while unlocking fractional
              ownership, transparency, and liquidity for diaspora investors.
            </p>
            <div className="mt-8 space-y-3">
              {SOLUTIONS.map((solution, i) => (
                <div
                  key={solution.title}
                  className={clsx(
                    "rounded-lg border px-4 py-3 transition-all duration-300",
                    activeIndex === i
                      ? "border-accent bg-accent-muted text-primary dark:text-accent"
                      : "border-border text-text-secondary"
                  )}
                >
                  <div className="flex items-center gap-3">
                    <span className="font-heading text-sm font-bold">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="text-sm font-medium">{solution.title}</span>
                  </div>
                  <p className="mt-2 pl-8 text-sm leading-relaxed text-text-secondary lg:hidden">
                    {solution.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="hidden space-y-20 lg:block">
            {SOLUTIONS.map((solution) => (
              <div
                key={solution.title}
                className="solution-feature min-h-[50vh] flex flex-col justify-center"
              >
                <h3 className="font-heading text-2xl font-bold md:text-3xl">
                  {solution.title}
                </h3>
                <p className="mt-4 text-base leading-relaxed text-text-secondary md:text-lg">
                  {solution.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
