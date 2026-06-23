"use client";

import { useEffect, useRef } from "react";
import {
  TrendingUp,
  Lock,
  ArrowLeftRight,
  EyeOff,
  Globe,
  LucideIcon,
} from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PROBLEMS } from "@/lib/content";
import { Card } from "@/components/ui/Card";
import { registerGSAP, prefersReducedMotion, staggerDelay } from "@/lib/animations";

const ICON_MAP: Record<string, LucideIcon> = {
  TrendingUp,
  Lock,
  ArrowLeftRight,
  EyeOff,
  Globe,
};

export function Problem() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    registerGSAP();
    const section = sectionRef.current;
    if (!section || prefersReducedMotion()) return;

    const cards = section.querySelectorAll(".problem-card");

    gsap.fromTo(
      cards,
      { y: 40, opacity: 0, rotation: () => Math.random() * 6 - 3 },
      {
        y: 0,
        opacity: 1,
        rotation: 0,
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
    <section ref={sectionRef} className="section-padding relative z-10 bg-bg-dark">
      <div className="section-container">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-heading text-3xl font-bold md:text-4xl lg:text-5xl">
            The Barriers Diaspora Investors Face
          </h2>
          <p className="mt-6 text-base leading-relaxed text-text-secondary md:text-lg">
            Africa&apos;s under-penetration in global real estate presents a unique
            opportunity, yet diaspora investors historically face barriers such as
            currency volatility, regulatory complexity, illiquidity, and high capital
            requirements that keep African markets out of reach.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {PROBLEMS.map((problem) => {
            const Icon = ICON_MAP[problem.icon] ?? Globe;
            return (
              <Card key={problem.title} className="problem-card h-full">
                <div className="icon-surface flex h-10 w-10 items-center justify-center rounded-lg">
                  <Icon className="h-5 w-5 text-accent" />
                </div>
                <h3 className="mt-4 font-heading text-base font-bold">
                  {problem.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                  {problem.description}
                </p>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
