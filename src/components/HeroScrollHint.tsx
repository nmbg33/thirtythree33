import { motion } from "framer-motion";

/**
 * Bottom-center scroll affordance.
 * Vertical hairline + pulsing dot that travels top→bottom.
 */
export default function HeroScrollHint() {
  return (
    <motion.div
      className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 z-10 pointer-events-none"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1.6, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      aria-hidden="true"
    >
      <span className="text-[10px] uppercase tracking-[0.35em] text-white/60">
        Scroll
      </span>
      <div className="relative w-px h-12 overflow-hidden bg-white/15">
        <motion.span
          className="absolute left-0 right-0 top-0 h-3 bg-[#FFE500]"
          animate={{ y: ["-100%", "400%"] }}
          transition={{
            duration: 1.8,
            ease: "easeInOut",
            repeat: Infinity,
            repeatDelay: 0.3,
          }}
        />
      </div>
    </motion.div>
  );
}
