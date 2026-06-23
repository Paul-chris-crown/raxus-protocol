import { Hero } from "@/components/sections/Hero";
import { MarqueeStrip } from "@/components/ui/MarqueeStrip";
import { Problem } from "@/components/sections/Problem";
import { Solution } from "@/components/sections/Solution";
import { Journey } from "@/components/sections/Journey";
import { Market } from "@/components/sections/Market";
import { Roadmap } from "@/components/sections/Roadmap";
import { Risk } from "@/components/sections/Risk";
import { Vision } from "@/components/sections/Vision";

export default function HomePage() {
  return (
    <>
      <Hero />
      <MarqueeStrip />
      <Problem />
      <Solution />
      <Journey />
      <Market />
      <Roadmap />
      <Risk />
      <Vision />
    </>
  );
}
