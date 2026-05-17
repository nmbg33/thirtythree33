import { motion, useScroll, useSpring } from "framer-motion";

/**
 * Top-of-page horizontal progress bar.
 * Reads native `scrollYProgress` (works with or without Lenis since Lenis
 * still drives the browser scrollY).
 */
export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX, transformOrigin: "0% 50%" }}
      className="fixed top-0 left-0 right-0 h-[2px] bg-[#FFE500] z-[100] pointer-events-none"
    />
  );
}
