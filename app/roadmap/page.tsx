import type { Metadata } from "next";
import { Roadmap } from "@/components/sections/Roadmap";
import { Button } from "@/components/ui/Button";
import { ROADMAP_PHASES, SITE } from "@/lib/content";
import { clsx } from "clsx";

export const metadata: Metadata = {
  title: "Roadmap",
  description:
    "RAXUS Protocol development roadmap: five phases from foundation to global African real estate platform.",
};

export default function RoadmapPage() {
  return (
    <div className="pt-24 md:pt-28">
      <section className="section-padding">
        <div className="section-container">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="font-heading text-4xl font-bold md:text-5xl lg:text-6xl">
              Protocol Roadmap
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-text-secondary">
              Building in five deliberate phases, from pilot properties to
              establishing RAXUS as the premier global platform for African
              real estate tokenization.
            </p>
          </div>
        </div>
      </section>

      <Roadmap />

      <section className="section-padding">
        <div className="section-container">
          <h2 className="text-center font-heading text-2xl font-bold md:text-3xl">
            Phase Overview
          </h2>
          <div className="mx-auto mt-12 max-w-4xl space-y-6">
            {ROADMAP_PHASES.map((phase) => (
              <div
                key={phase.phase}
                className={clsx(
                  "rounded-card border p-6 md:p-8",
                  phase.status === "active"
                    ? "roadmap-active"
                    : "border-dashed border-border bg-bg-card"
                )}
              >
                <div className="flex flex-wrap items-center gap-3">
                  <span className="rounded-pill bg-primary-muted px-3 py-1 text-xs font-semibold text-primary dark:text-accent">
                    Phase {phase.phase}
                  </span>
                  {phase.status === "active" && (
                    <span className="rounded-pill bg-accent-muted px-3 py-1 text-xs font-semibold text-primary dark:text-accent">
                      In Progress
                    </span>
                  )}
                </div>
                <h3 className="mt-4 font-heading text-xl font-bold">
                  {phase.title}
                </h3>
                <p className="mt-2 text-text-secondary">{phase.description}</p>
              </div>
            ))}
          </div>
          <div className="mt-12 text-center">
            <Button href={SITE.docs} external>
              View Full Roadmap in Docs
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
