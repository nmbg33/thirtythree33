import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import AnimatedButton from "./AnimatedButton";
import SmartImage from "./SmartImage";

const easeOutExpo = [0.22, 1, 0.36, 1] as const;

/**
 * Manifesto section with inline images embedded in text
 * Creates the distinctive editorial feel of the reference site
 */
export default function InlineImageManifesto() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10%" });

  return (
    <section ref={ref} className="py-32 md:py-40 px-6 md:px-16 bg-white">
      <div className="max-w-[1100px] mx-auto">
        <motion.p
          className="text-sm font-medium tracking-tight text-neutral-400 uppercase text-center mb-10"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6 }}
        >
          WE BUILD WHAT (REALLY) MATTERS
        </motion.p>
        <motion.h2
          className="font-serif text-[clamp(1.8rem,4.5vw,3.5rem)] leading-[1.35] text-[#050505] text-center"
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, ease: easeOutExpo }}
        >
          Every business deserves a{" "}
          <span className="inline-image mx-2 w-[100px] md:w-[120px] h-[65px] md:h-[80px]">
            <SmartImage
              slug="dsc-2698"
              alt="Flat Burger"
              sizes="(min-width: 768px) 120px, 100px"
              className="w-full h-full"
            />
          </span>{" "}
          digital presence that works as hard as they do.{" "}
          <span className="inline-image mx-2 w-[100px] md:w-[120px] h-[65px] md:h-[80px]">
            <SmartImage
              slug="4dde6d14-6ac6-4f87-a060-8cca0f9911f4"
              alt="Flat Burger Classic"
              sizes="(min-width: 768px) 120px, 100px"
              className="w-full h-full"
            />
          </span>{" "}
          But most only get{" "}
          <u className="decoration-2 underline-offset-[6px]">templates</u>, NOT{" "}
          <u className="decoration-2 underline-offset-[6px]">experiences</u>!
        </motion.h2>

        <motion.div
          className="text-center mt-12"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.3, ease: easeOutExpo }}
        >
          <AnimatedButton to="/portfolio" variant="outline-dark">
            View Our Work
          </AnimatedButton>
        </motion.div>
      </div>
    </section>
  );
}
