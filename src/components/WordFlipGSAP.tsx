import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "../lib/gsap";

interface WordFlipGSAPProps {
  lines: string[];
  className?: string;
}

/**
 * GSAP scroll-scrubbed word flip animation
 * As user scrolls through the section, each word flips in progressively
 * Matches the reference site's signature animation exactly
 */
export default function WordFlipGSAP({ lines, className = "" }: WordFlipGSAPProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const ctx = gsap.context(() => {
      const words = container.querySelectorAll(".word-flip-main");

      words.forEach((word) => {
        const hidden = word.querySelector(".word-flip-hidden");
        const visible = word.querySelector(".word-flip-visible");

        if (!hidden || !visible) return;

        // Hidden ghost copy slides UP and OUT
        gsap.fromTo(
          hidden,
          { yPercent: 0 },
          {
            yPercent: -100,
            ease: "power2.in",
            scrollTrigger: {
              trigger: word,
              start: "bottom bottom",
              end: "top 55%",
              scrub: 0.8,
            },
          }
        );

        // Visible copy slides UP and IN
        gsap.fromTo(
          visible,
          { yPercent: 100 },
          {
            yPercent: 0,
            ease: "power2.out",
            scrollTrigger: {
              trigger: word,
              start: "bottom bottom",
              end: "top 55%",
              scrub: 0.8,
            },
          }
        );
      });
    }, container);

    return () => ctx.revert();
  }, [lines]);

  return (
    <div ref={containerRef} className={className}>
      <h2 className="text-[clamp(2.5rem,8vw,6.5rem)] font-bold uppercase leading-[1.05] tracking-[-0.02em] text-[#050505]">
        {lines.map((line, li) => (
          <span key={li} className="block">
            {line.split(" ").map((word, wi) => (
              <span
                key={wi}
                className="word-flip-main relative inline-block mr-[0.25em]"
                style={{ clipPath: "polygon(0 0%, 0 98%, 100% 98%, 100% 0%)" }}
              >
                {/* Hidden ghost — starts visible, slides up and out */}
                <span
                  className="word-flip-hidden absolute left-0 top-0 opacity-25 blur-[0.5px]"
                  style={{ display: "inline-block" }}
                >
                  {word}
                </span>
                {/* Visible — starts below, slides up into view */}
                <span className="word-flip-visible" style={{ display: "inline-block" }}>
                  {word}
                </span>
              </span>
            ))}
          </span>
        ))}
      </h2>
    </div>
  );
}
