import { ReactNode, useEffect, useRef } from "react";
import { gsap } from "../lib/gsap";

interface MagneticButtonProps {
  children: ReactNode;
  className?: string;
  /** 0..1 — how strongly element pulls toward cursor. Default 0.3 */
  strength?: number;
  /** Bounding-box radius in px outside element where magnet engages */
  padding?: number;
  as?: "div" | "span";
}

/**
 * GPU-friendly magnetic wrapper.
 * Uses GSAP quickTo for translate + elastic release on leave.
 * No React re-renders during pointermove.
 *
 * Skipped on touch/coarse pointers and reduced-motion.
 */
export default function MagneticButton({
  children,
  className = "",
  strength = 0.3,
  padding = 24,
  as = "div",
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement | HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const xTo = gsap.quickTo(el, "x", { duration: 0.45, ease: "power3.out" });
    const yTo = gsap.quickTo(el, "y", { duration: 0.45, ease: "power3.out" });

    const onMove = (e: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;
      const maxX = rect.width / 2 + padding;
      const maxY = rect.height / 2 + padding;
      if (Math.abs(dx) > maxX || Math.abs(dy) > maxY) {
        xTo(0);
        yTo(0);
        return;
      }
      xTo(dx * strength);
      yTo(dy * strength);
    };

    const onLeave = () => {
      gsap.to(el, {
        x: 0,
        y: 0,
        duration: 0.7,
        ease: "elastic.out(1, 0.4)",
      });
    };

    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);

    return () => {
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
      gsap.killTweensOf(el);
    };
  }, [strength, padding]);

  const Tag = as;
  return (
    <Tag
      ref={ref as React.RefObject<HTMLDivElement & HTMLSpanElement>}
      className={`inline-block will-change-transform ${className}`}
    >
      {children}
    </Tag>
  );
}
