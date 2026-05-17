import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import AnimatedButton from "./AnimatedButton";
import { useI18n } from "../i18n/I18nProvider";

const easeOutExpo = [0.22, 1, 0.36, 1] as const;

export default function CTASection() {
  const { t } = useI18n();
  const ctaRef = useRef<HTMLElement>(null);
  const ctaInView = useInView(ctaRef, { once: true, margin: "-15%" });

  return (
    <section
      ref={ctaRef}
      className="relative py-32 md:py-48 text-white text-center overflow-hidden"
    >
      {/* Full-bleed photo background */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=1920&h=1080&fit=crop&q=80"
          alt=""
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/55" />
      </div>

      <div className="relative z-10 max-w-[1400px] mx-auto px-5 md:px-8 lg:px-16">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={ctaInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.85, ease: easeOutExpo }}
        >
          <h2 className="text-[clamp(2.5rem,6vw,4.5rem)] font-bold uppercase tracking-tight leading-[1.05] mb-8">
            {t("contact.title.1")}<br />
            <span className="text-[#FFE500]">{t("contact.title.2")}?</span>
          </h2>
          <p className="text-white/60 text-lg max-w-md mx-auto mb-12 leading-relaxed">
            {t("contact.subtitle")}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <AnimatedButton to="/contact" variant="outline-light">
              {t("contact.cta1")}
            </AnimatedButton>
            <AnimatedButton to="/book" variant="yellow">
              {t("contact.cta2")}
            </AnimatedButton>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
