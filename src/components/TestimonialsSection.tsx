import { useRef } from "react";
import { motion, useInView, Variants } from "framer-motion";
import { useI18n } from "../i18n/I18nProvider";

interface Testimonial {
  id: number;
  roleKey: string;
  projectKey: string;
  quoteKey: string;
  cardClass: string;
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    roleKey: "testimonials.1.role",
    projectKey: "testimonials.1.project",
    quoteKey: "testimonials.1.quote",
    cardClass: "bg-[#FFF9F0]", // Cream
  },
  {
    id: 2,
    roleKey: "testimonials.2.role",
    projectKey: "testimonials.2.project",
    quoteKey: "testimonials.2.quote",
    cardClass: "bg-[#FFE500]", // Yellow
  },
  {
    id: 3,
    roleKey: "testimonials.3.role",
    projectKey: "testimonials.3.project",
    quoteKey: "testimonials.3.quote",
    cardClass: "bg-[#E8B4F8]", // Pink/Lavender
  },
];

const easeOutExpo = [0.22, 1, 0.36, 1] as const;

const staggerContainer: Variants = {
  initial: {},
  animate: { transition: { staggerChildren: 0.1 } },
};

const staggerChild: Variants = {
  initial: { opacity: 0, y: 40 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: easeOutExpo }
  },
};

export default function TestimonialsSection() {
  const { t } = useI18n();
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { once: true, margin: "-15%" });

  return (
    <section
      ref={sectionRef}
      className="py-20 md:py-32 bg-white"
    >
      <div className="max-w-[1400px] mx-auto px-5 md:px-8 lg:px-16">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: easeOutExpo }}
          className="mb-12 md:mb-16"
        >
          <h2 className="font-serif text-4xl md:text-5xl text-[#050505]">
            Testimonials
          </h2>
        </motion.div>

        {/* Testimonial cards - 3 columns */}
        <motion.div
          initial="initial"
          animate={inView ? "animate" : "initial"}
          variants={staggerContainer}
          className="grid md:grid-cols-3 gap-6"
        >
          {testimonials.map((testimonial) => (
            <motion.div
              key={testimonial.id}
              variants={staggerChild}
              className={`${testimonial.cardClass} rounded-2xl p-8 md:p-10 flex flex-col min-h-[320px]`}
            >
              <p className="text-[#050505] text-base md:text-lg leading-[1.7] flex-grow mb-8">
                "{t(testimonial.quoteKey)}"
              </p>
              <div className="mt-auto">
                <div className="font-semibold text-[#050505]">{t(testimonial.projectKey)}</div>
                <div className="text-sm text-[#050505]/60 mt-1">{t(testimonial.roleKey)}</div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
