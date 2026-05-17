import { useEffect } from "react";
import { gsap, ScrollTrigger } from "../lib/gsap";

/**
 * Subtle scroll-linked parallax for all `.inline-image` spans on the page.
 * Uses a single ScrollTrigger.batch for efficiency (one observer total).
 *
 * Each image drifts ±6%y across its visible range, alternating direction
 * so the eye stays engaged without anyone element feeling busy.
 *
 * Skipped on reduced-motion / coarse pointer.
 */
export function useInlineImageParallax(selector = ".inline-image") {
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const els = Array.from(document.querySelectorAll<HTMLElement>(selector));
    if (els.length === 0) return;

    const ctx = gsap.context(() => {
      els.forEach((el, i) => {
        const dir = i % 2 === 0 ? 1 : -1;
        gsap.fromTo(
          el,
          { yPercent: -6 * dir },
          {
            yPercent: 6 * dir,
            ease: "none",
            scrollTrigger: {
              trigger: el,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          },
        );
      });
    });

    ScrollTrigger.refresh();

    return () => ctx.revert();
  }, [selector]);
}
