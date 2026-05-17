import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "../lib/gsap";

/**
 * Hook for hero background parallax effect
 * Image moves down and fades as user scrolls
 */
export function useHeroParallax(imageSelector: string, sectionSelector: string) {
  const initialized = useRef(false);

  useEffect(() => {
    if (initialized.current) return;
    initialized.current = true;

    const image = document.querySelector(imageSelector);
    const section = document.querySelector(sectionSelector);

    if (!image || !section) return;

    const ctx = gsap.context(() => {
      gsap.to(image, {
        yPercent: 30,
        opacity: 0.5,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    });

    return () => ctx.revert();
  }, [imageSelector, sectionSelector]);
}

/**
 * Hook for diagonal stripe parallax effect
 * Bars move at different speeds creating spread effect
 */
export function useStripeParallax(containerSelector: string) {
  const initialized = useRef(false);

  useEffect(() => {
    if (initialized.current) return;
    initialized.current = true;

    const container = document.querySelector(containerSelector);
    if (!container) return;

    const bars = container.querySelectorAll(".hero-mask-bar");
    // Per-bar drift; yellow accent (index 1) sweeps wider to feel "alive"
    const offsets = ["-2.6em", "-3.2em", "-1.8em", "-0.9em"];

    const ctx = gsap.context(() => {
      bars.forEach((bar, i) => {
        gsap.to(bar, {
          y: offsets[i] || "-0.8em",
          ease: "none",
          scrollTrigger: {
            trigger: ".hero-section",
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      });
    });

    return () => ctx.revert();
  }, [containerSelector]);
}
