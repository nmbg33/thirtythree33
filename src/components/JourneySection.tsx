import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import { useI18n } from "../i18n/I18nProvider";

interface JourneyStep {
  id: string;
  coordinates: string;
  titleKey: string;
  descKey: string;
  number: string;
}

const journeySteps: JourneyStep[] = [
  { id: "explore", coordinates: "44.8176° N, 20.4633° E", titleKey: "journey.step.1.title", descKey: "journey.step.1.desc", number: "01" },
  { id: "strategy", coordinates: "48.2082° N, 16.3738° E", titleKey: "journey.step.2.title", descKey: "journey.step.2.desc", number: "02" },
  { id: "concept", coordinates: "52.5200° N, 13.4050° E", titleKey: "journey.step.3.title", descKey: "journey.step.3.desc", number: "03" },
  { id: "design", coordinates: "45.4642° N, 9.1900° E", titleKey: "journey.step.4.title", descKey: "journey.step.4.desc", number: "04" },
  { id: "production", coordinates: "41.9028° N, 12.4964° E", titleKey: "journey.step.5.title", descKey: "journey.step.5.desc", number: "05" },
  { id: "growth", coordinates: "40.4168° N, 3.7038° W", titleKey: "journey.step.6.title", descKey: "journey.step.6.desc", number: "06" },
];

function ProcessItem({ step, index, t }: { step: JourneyStep; index: number; t: (key: string) => string }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: false, amount: 0.5 });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0.3, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0.3, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="border-t border-white/10 py-6 md:py-8 grid grid-cols-[auto_1fr_auto] md:grid-cols-[1fr_2fr_1fr] gap-4 md:gap-8 items-center"
    >
      <div className="text-sm text-white/50">{step.number}</div>
      <div className="text-xl md:text-3xl font-semibold text-white">{t(step.titleKey)}</div>
      <div className="text-right text-xs md:text-sm text-white/40 font-mono">{step.coordinates}</div>
    </motion.div>
  );
}

export default function JourneySection() {
  const { t } = useI18n();
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const headerInView = useInView(headerRef, { once: true, margin: "0px" });

  return (
    <section ref={sectionRef} id="strategy" className="py-16 md:py-32 bg-transparent relative">
      <div className="max-w-[1400px] mx-auto px-5 md:px-8 lg:px-16">
        {/* Header */}
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 25 }}
          animate={headerInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
          className="mb-12 md:mb-20"
        >
          <div className="text-sm uppercase tracking-[0.2em] text-white/50 mb-4">
            {t("journey.badge")}
          </div>
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold text-white max-w-3xl">
            {t("journey.title.1")}{" "}
            <span className="text-white/50">{t("journey.title.2")}</span>
          </h2>
        </motion.div>

        {/* Process List */}
        <div className="space-y-0">
          {journeySteps.map((step, index) => (
            <ProcessItem key={step.id} step={step} index={index} t={t} />
          ))}
        </div>
      </div>
    </section>
  );
}
