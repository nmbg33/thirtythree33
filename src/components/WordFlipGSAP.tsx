import { useEffect, useRef } from "react";
import { gsap } from "../lib/gsap";

interface WordFlipGSAPProps {
  lines: string[];
  className?: string;
}

/**
 * Scroll-scrubbed word flip:
 *   • Word starts skewed 6° down, color #C7C7C7
 *   • As you scroll past, skew → 0, color → #050505
 *   • Lifts via y 100% → 0
 *
 * Cleaner / more refined than the older clip-path + blur ghost approach.
 */
export default function WordFlipGSAP({ lines, className = "" }: WordFlipGSAPProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const ctx = gsap.context(() => {
      const words = container.querySelectorAll<HTMLElement>(".word-flip-target");

      words.forEach((word) => {
        gsap.fromTo(
          word,
          {
            yPercent: 110,
            skewY: 6,
            color: "#C7C7C7",
          },
          {
            yPercent: 0,
            skewY: 0,
            color: "#050505",
            ease: "expo.out",
            scrollTrigger: {
              trigger: word,
              start: "top 85%",
              end: "top 40%",
              scrub: 0.6,
            },
          },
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
                className="relative inline-block mr-[0.25em] overflow-hidden align-middle"
              >
                <span
                  className="word-flip-target inline-block will-change-transform"
                  style={{ transformOrigin: "0% 100%" }}
                >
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
