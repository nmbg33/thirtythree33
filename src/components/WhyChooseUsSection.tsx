import { motion, useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { useI18n } from "../i18n/I18nProvider";
import { Link } from "react-router-dom";

interface Reason {
  iconPath: string;
  titleKey: string;
  descKey: string;
}

const reasons: Reason[] = [
  {
    iconPath: "M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456zM16.894 20.567L16.5 21.75l-.394-1.183a2.25 2.25 0 00-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 001.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 001.423 1.423l1.183.394-1.183.394a2.25 2.25 0 00-1.423 1.423z",
    titleKey: "why.reason.1.title",
    descKey: "why.reason.1.desc",
  },
  {
    iconPath: "M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z",
    titleKey: "why.reason.2.title",
    descKey: "why.reason.2.desc",
  },
  {
    iconPath: "M2.25 18L9 11.25l4.306 4.307a11.95 11.95 0 015.814-5.519l2.74-1.22m0 0l-5.94-2.28m5.94 2.28l-2.28 5.941",
    titleKey: "why.reason.3.title",
    descKey: "why.reason.3.desc",
  },
  {
    iconPath: "M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z",
    titleKey: "why.reason.4.title",
    descKey: "why.reason.4.desc",
  },
  {
    iconPath: "M9 12.75L11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 01-1.043 3.296 3.745 3.745 0 01-3.296 1.043A3.745 3.745 0 0112 21c-1.268 0-2.39-.63-3.068-1.593a3.746 3.746 0 01-3.296-1.043 3.745 3.745 0 01-1.043-3.296A3.745 3.745 0 013 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 011.043-3.296 3.746 3.746 0 013.296-1.043A3.746 3.746 0 0112 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 013.296 1.043 3.746 3.746 0 011.043 3.296A3.745 3.745 0 0121 12z",
    titleKey: "why.reason.5.title",
    descKey: "why.reason.5.desc",
  },
  {
    iconPath: "M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z",
    titleKey: "why.reason.6.title",
    descKey: "why.reason.6.desc",
  },
];

export default function WhyChooseUsSection() {
  const { t } = useI18n();
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-50px" });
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
      className="py-16 md:py-32 bg-transparent relative overflow-hidden"
    >
      <div className="max-w-[1400px] mx-auto px-5 md:px-8 lg:px-16">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
          className="mb-12 md:mb-20"
        >
          <div className="text-sm uppercase tracking-[0.2em] text-white/50 mb-4">
            {t("why.badge")}
          </div>
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold text-white max-w-3xl">
            {t("why.title.1")}
            <span className="text-white/50"> {t("why.title.2")}</span>
          </h2>
        </motion.div>

        {/* Reasons grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 mb-12 md:mb-16">
          {reasons.map((reason, index) => (
            <motion.div
              key={reason.titleKey}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.6,
                delay: index * 0.08,
                ease: "easeOut",
              }}
              whileHover={!isMobile ? { y: -4 } : undefined}
              className="group relative"
            >
              <div className="h-full p-6 md:p-8 border border-white/10 hover:border-white/20 transition-all duration-500 relative overflow-hidden">
                <div className="absolute inset-0 bg-white/[0.02] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                <div className="w-12 h-12 mb-5 flex items-center justify-center border border-white/20 relative z-10">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d={reason.iconPath} />
                  </svg>
                </div>

                <h3 className="text-lg md:text-xl font-semibold text-white mb-3 relative z-10">
                  {t(reason.titleKey)}
                </h3>
                <p className="text-sm md:text-base text-white/60 leading-relaxed relative z-10">
                  {t(reason.descKey)}
                </p>

                <span className="absolute -bottom-2 -right-2 text-6xl md:text-8xl font-bold text-white/[0.03] pointer-events-none">
                  0{index + 1}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-center"
        >
          <Link
            to="/book"
            className="cta-button inline-block text-base md:text-lg font-semibold"
          >
            {t("why.cta")}
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
