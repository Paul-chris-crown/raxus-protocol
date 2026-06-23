import { STATS } from "@/lib/content";

export function MarqueeStrip() {
  const items = [...STATS, ...STATS];

  return (
    <div className="relative overflow-hidden border-y border-border bg-bg-card py-4">
      <div className="flex animate-marquee whitespace-nowrap">
        {items.map((stat, i) => (
          <div key={i} className="flex shrink-0 items-center">
            <span className="px-8 font-heading text-sm font-semibold text-text-primary md:text-base">
              {stat.value}
            </span>
            <span className="px-2 text-text-secondary">·</span>
            <span className="px-4 text-sm text-text-secondary md:text-base">
              {stat.label}
            </span>
            <span className="mx-4 h-1.5 w-1.5 rounded-full bg-accent" />
          </div>
        ))}
      </div>
    </div>
  );
}
