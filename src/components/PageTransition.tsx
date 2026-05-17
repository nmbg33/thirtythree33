import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { gsap } from "../lib/gsap";

/**
 * Locomotive-style page transition.
 * On route change: yellow panel sweeps in from right → covers
 * viewport → exits to left. Sleek 700ms total.
 *
 * Skipped on the very first mount and on prefers-reduced-motion.
 */
export default function PageTransition() {
  const location = useLocation();
  const panelRef = useRef<HTMLDivElement>(null);
  const isFirst = useRef(true);
  const [enabled, setEnabled] = useState(true);

  useEffect(() => {
    if (typeof window === "undefined") return;
    setEnabled(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  useEffect(() => {
    if (isFirst.current) {
      isFirst.current = false;
      return;
    }
    if (!enabled || !panelRef.current) return;

    const tl = gsap.timeline();
    tl.set(panelRef.current, { xPercent: 101, display: "block" })
      .to(panelRef.current, {
        xPercent: 0,
        duration: 0.45,
        ease: "expo.inOut",
      })
      .to(panelRef.current, {
        xPercent: -101,
        duration: 0.45,
        ease: "expo.inOut",
        delay: 0.05,
      })
      .set(panelRef.current, { display: "none" });

    return () => {
      tl.kill();
    };
  }, [location.pathname, enabled]);

  return (
    <div
      ref={panelRef}
      aria-hidden="true"
      className="fixed inset-0 z-[9000] bg-[#FFE500] pointer-events-none"
      style={{ display: "none", transform: "translateX(101%)" }}
    />
  );
}
