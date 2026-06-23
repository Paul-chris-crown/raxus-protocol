import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function registerGSAP() {
  if (typeof window !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);
  }
}

export const prefersReducedMotion = (): boolean => {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
};

export const fadeUpPreset = {
  y: 20,
  opacity: 0,
  duration: 0.6,
  ease: "power2.out",
};

export const staggerDelay = 0.12;

export const scrollTriggerDefaults = {
  start: "top 80%",
  toggleActions: "play none none none",
};

export function animateFadeUp(
  elements: gsap.TweenTarget,
  options?: gsap.TweenVars
) {
  if (prefersReducedMotion()) {
    gsap.set(elements, { opacity: 1, y: 0 });
    return;
  }

  const scrollTriggerOptions =
    typeof options?.scrollTrigger === "object" && options.scrollTrigger !== null
      ? (options.scrollTrigger as ScrollTrigger.Vars)
      : {};

  gsap.from(elements, {
    ...fadeUpPreset,
    ...options,
    scrollTrigger: {
      trigger: scrollTriggerOptions.trigger ?? (elements as gsap.DOMTarget),
      ...scrollTriggerDefaults,
      ...scrollTriggerOptions,
    },
  });
}

export function animateStaggerFadeUp(
  container: gsap.DOMTarget,
  childSelector: string,
  options?: gsap.TweenVars
) {
  if (prefersReducedMotion()) {
    gsap.set(`${container} ${childSelector}`, { opacity: 1, y: 0 });
    return;
  }

  const scrollTriggerOptions =
    typeof options?.scrollTrigger === "object" && options.scrollTrigger !== null
      ? (options.scrollTrigger as ScrollTrigger.Vars)
      : {};

  gsap.from(`${container} ${childSelector}`, {
    ...fadeUpPreset,
    stagger: staggerDelay,
    ...options,
    scrollTrigger: {
      trigger: scrollTriggerOptions.trigger ?? container,
      ...scrollTriggerDefaults,
      ...scrollTriggerOptions,
    },
  });
}

export function splitWordsAnimation(
  element: HTMLElement,
  options?: gsap.TweenVars
) {
  if (prefersReducedMotion()) return;

  const text = element.textContent ?? "";
  const words = text.split(" ");
  element.innerHTML = words
    .map((word) => `<span class="inline-block overflow-hidden"><span class="word inline-block">${word}</span></span>`)
    .join(" ");

  gsap.from(element.querySelectorAll(".word"), {
    y: "100%",
    opacity: 0,
    duration: 0.6,
    ease: "power2.out",
    stagger: 0.08,
    ...options,
  });
}
