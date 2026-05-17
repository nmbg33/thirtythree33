import { motion } from "framer-motion";
import ClipRevealText from "./ClipRevealText";

const easeOutExpo = [0.22, 1, 0.36, 1] as const;

interface SubpageHeroProps {
  label: string;
  title: string;
  subtitle?: string;
  backgroundImage?: string;
}

export default function SubpageHero({ label, title, subtitle, backgroundImage }: SubpageHeroProps) {
  return (
    <section className="relative bg-[#0A0A0A] pt-40 pb-24 md:pt-48 md:pb-32 px-6 md:px-16 overflow-hidden">
      {backgroundImage && (
        <div className="absolute inset-0">
          <img
            src={backgroundImage}
            alt=""
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/60" />
        </div>
      )}

      <div className="relative z-10 max-w-[1200px] mx-auto">
        <motion.p
          className="text-xs uppercase tracking-[0.2em] text-white/50 mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2, ease: easeOutExpo }}
        >
          {label}
        </motion.p>

        <h1 className="text-[clamp(2.5rem,6vw,5rem)] font-semibold text-white uppercase tracking-[-0.02em] leading-[0.95]">
          <ClipRevealText text={title} delay={0.3} />
        </h1>

        {subtitle && (
          <motion.p
            className="text-white/60 text-lg md:text-xl max-w-[600px] mt-8 leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.9, ease: easeOutExpo }}
          >
            {subtitle}
          </motion.p>
        )}
      </div>
    </section>
  );
}
