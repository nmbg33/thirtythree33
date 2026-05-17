import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import { useI18n } from "../i18n/I18nProvider";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface Stat {
  value: number;
  suffix: string;
  labelKey: string;
}

const stats: Stat[] = [
  { value: 150, suffix: "", labelKey: "results.stat.1.label" },
  { value: 98, suffix: "%", labelKey: "results.stat.2.label" },
  { value: 12, suffix: "", labelKey: "results.stat.3.label" },
  { value: 35, suffix: "", labelKey: "results.stat.4.label" },
];

function AnimatedStatNumber({ value, suffix, isInView }: { value: number; suffix: string; isInView: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const animated = useRef(false);

  useEffect(() => {
    if (isInView && ref.current && !animated.current) {
      animated.current = true;
      gsap.to(ref.current, {
        innerHTML: value,
        duration: 2,
        snap: { innerHTML: 1 },
        ease: "power2.out",
      });
    }
  }, [isInView, value]);

  return (
    <span className="tabular-nums">
      <span ref={ref}>0</span>{suffix}
    </span>
  );
}

export default function ResultsSection() {
  const { t } = useI18n();
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  return (
    <section
      ref={sectionRef}
      className="py-16 md:py-32 bg-transparent relative"
    >
      <div className="max-w-[1400px] mx-auto px-5 md:px-8 lg:px-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.labelKey}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: isMobile ? 0.3 : 0.7,
                delay: index * 0.1,
                ease: "easeOut",
              }}
              className="text-center p-6 md:p-8 border border-white/10"
            >
              <div className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-3">
                <AnimatedStatNumber value={stat.value} suffix={stat.suffix} isInView={isInView} />
              </div>
              <div className="text-sm text-white/50 uppercase tracking-[0.1em]">
                {t(stat.labelKey)}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
