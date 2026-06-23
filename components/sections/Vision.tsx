"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { Button } from "@/components/ui/Button";
import { SITE } from "@/lib/content";
import { registerGSAP, prefersReducedMotion } from "@/lib/animations";

export function Vision() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    registerGSAP();
    const section = sectionRef.current;
    if (!section || prefersReducedMotion()) return;

    gsap.from(section.querySelectorAll(".vision-orb"), {
      y: 20,
      opacity: 0,
      duration: 3,
      stagger: 0.5,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
    });
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative z-10 overflow-hidden section-padding gradient-vision"
    >
      <div className="vision-orb absolute -left-20 top-20 h-64 w-64 rounded-full bg-accent-muted blur-3xl" />
      <div className="vision-orb absolute -right-20 bottom-20 h-80 w-80 rounded-full bg-primary-muted blur-3xl" />

      <div className="section-container relative z-10 text-center">
        <h2 className="font-heading text-3xl font-bold text-white md:text-4xl lg:text-5xl">
          Africa&apos;s Real Estate, Unlocked for the World
        </h2>
        <p className="mx-auto mt-6 max-w-3xl text-base leading-relaxed text-white/85 md:text-lg">
          RAXUS aims to democratize access to African real estate, provide secure
          USD-denominated investments, unlock liquidity, and empower diaspora
          investors while fostering sustainable economic growth across the continent.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <Button href="/contact" size="lg" variant="on-dark">
            Join the Protocol
          </Button>
          <Button href={SITE.docs} variant="secondary" size="lg" external className="border-white/40 text-white hover:border-white hover:bg-white/10 hover:text-white">
            Read the Whitepaper
          </Button>
        </div>
      </div>
    </section>
  );
}
