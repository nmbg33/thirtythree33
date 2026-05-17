import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import AnimatedButton from "../components/AnimatedButton";
import BlurRevealText from "../components/BlurRevealText";
import { usePageMeta } from "../hooks/usePageMeta";

export default function NotFound() {
  usePageMeta({
    title: "404 — Page not found",
    description: "The page you’re looking for doesn’t exist or has been moved.",
    robots: "noindex,follow",
  });

  return (
    <main className="min-h-screen bg-[#0a0a0a] text-white flex flex-col items-center justify-center px-6 relative overflow-hidden">
      <motion.div
        aria-hidden="true"
        className="absolute -top-32 -right-24 w-[520px] h-[520px] rounded-full bg-[#FFE500]/15 blur-3xl"
        initial={{ scale: 0.6, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
      />

      <div className="relative z-10 text-center max-w-[760px]">
        <motion.p
          className="text-xs uppercase tracking-[0.4em] text-white/40 mb-6"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.7 }}
        >
          Error · 404 · Page not found
        </motion.p>

        <h1 className="text-[clamp(5rem,18vw,12rem)] font-medium uppercase leading-[0.9] tracking-[-0.04em] mb-8">
          <BlurRevealText text="404" by="char" delay={0.3} stagger={0.08} />
        </h1>

        <motion.p
          className="text-white/70 text-lg md:text-xl max-w-[520px] mx-auto mb-10 leading-relaxed"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.7 }}
        >
          The page you’re looking for doesn’t exist or has moved. Let’s get you
          back to something that does.
        </motion.p>

        <motion.div
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.7 }}
        >
          <AnimatedButton to="/" variant="yellow">
            Back Home
          </AnimatedButton>
          <Link
            to="/portfolio"
            className="text-white/70 hover:text-white text-sm uppercase tracking-[0.2em] transition-colors"
            data-cursor
          >
            See our work →
          </Link>
        </motion.div>
      </div>
    </main>
  );
}
