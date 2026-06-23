"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { RISK_CATEGORIES } from "@/lib/content";
import { FlipCard } from "@/components/ui/FlipCard";
import { registerGSAP, prefersReducedMotion, staggerDelay } from "@/lib/animations";

export function Risk() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    registerGSAP();
    const section = sectionRef.current;
    if (!section || prefersReducedMotion()) return;

    const cards = section.querySelectorAll(".risk-card");

    gsap.fromTo(
      cards,
      { y: 30, opacity: 0 },
      {
        y: 0,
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
      className="section-padding relative z-20 bg-bg-dark"
    >
      <div className="section-container">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-heading text-3xl font-bold md:text-4xl lg:text-5xl">
            Built With Protection at Every Layer
          </h2>
          <p className="mt-6 text-base leading-relaxed text-text-secondary md:text-lg">
            Every investment is protected through USD denomination, regulatory
            compliance, secondary market liquidity, smart contract automation, and
            on-chain governance.
          </p>
        </div>
        <div className="relative z-10 mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {RISK_CATEGORIES.map((item) => (
            <div key={item.risk} className="risk-card">
              <FlipCard front={item.risk} back={item.mitigation} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
