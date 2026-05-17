import { useEffect, useRef, ReactNode } from "react";
import { gsap, ScrollTrigger } from "../lib/gsap";

interface LineRevealProps {
  children: ReactNode;
  className?: string;
  tag?: keyof JSX.IntrinsicElements;
  delay?: number;
  stagger?: number;
}

/**
 * GSAP line reveal animation
 * Text lines animate from yPercent: 110 to 0 with power4.out easing
 * Matches the reference site's text reveal animation
 */
export default function LineReveal({
  children,
  className = "",
  tag: Tag = "div",
  delay = 0,
  stagger = 0.1,
}: LineRevealProps) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const ctx = gsap.context(() => {
      const lines = element.querySelectorAll(".reveal-line");

      if (lines.length === 0) return;

      gsap.fromTo(
        lines,
        { yPercent: 110 },
        {
          yPercent: 0,
          duration: 0.75,
          ease: "power4.out",
          stagger: stagger,
          delay: delay,
          scrollTrigger: {
            trigger: element,
            start: "top 85%",
            toggleActions: "play none none none",
          },
        }
      );
    }, element);

    return () => ctx.revert();
  }, [delay, stagger]);

  return (
    // @ts-ignore - dynamic tag
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  );
}

/**
 * Wrapper for individual reveal lines
 * Use inside LineReveal component
 */
export function RevealLine({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <span className={`block overflow-hidden ${className}`}>
      <span className="reveal-line block">{children}</span>
    </span>
  );
}
