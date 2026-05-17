import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { useI18n } from "../i18n/I18nProvider";

const easeOutExpo = [0.22, 1, 0.36, 1] as const;

interface Testimonial {
  id: number;
  quote: string;
  name: string;
  company: string;
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    quote: "Working with thirtythree transformed our brand completely. Their strategic approach and attention to detail exceeded all expectations.",
    name: "Marko Petrović",
    company: "FlatBurger",
  },
  {
    id: 2,
    quote: "The team delivered a website that not only looks stunning but performs exceptionally. Our conversion rates increased by 40% within the first month.",
    name: "Ana Jovanović",
    company: "Zonex",
  },
  {
    id: 3,
    quote: "Their creative vision and technical expertise are unmatched. They understood our vision from day one and brought it to life beautifully.",
    name: "Stefan Nikolić",
    company: "Ember Coffee",
  },
  {
    id: 4,
    quote: "Professional, creative, and incredibly dedicated. thirtythree is the partner every ambitious brand needs.",
    name: "Jelena Marković",
    company: "Studio Norma",
  },
  {
    id: 5,
    quote: "From strategy to execution, every step was handled with care. The results speak for themselves - our brand has never been stronger.",
    name: "Nikola Savić",
    company: "Pulse Campaign",
  },
];

/**
 * Horizontal scrolling testimonial carousel
 * Auto-scrolls infinitely, pauses on hover
 * Matches whatmattersagency.com reference
 */
export default function TestimonialsCarousel() {
  const { t } = useI18n();
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { once: true, margin: "-15%" });

  // Duplicate testimonials for seamless loop
  const doubled = [...testimonials, ...testimonials];

  return (
    <section ref={sectionRef} className="py-32 overflow-hidden bg-white">
      {/* Header */}
      <div className="px-6 md:px-16 max-w-[1200px] mx-auto mb-12">
        <motion.h2
          className="font-serif text-[clamp(2rem,4vw,3.5rem)] text-[#050505]"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: easeOutExpo }}
        >
          Testimonials
        </motion.h2>
      </div>

      {/* Carousel */}
      <motion.div
        className="flex gap-6 animate-testimonial-scroll"
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ duration: 0.8, delay: 0.3 }}
      >
        {doubled.map((testimonial, i) => (
          <div
            key={`${testimonial.id}-${i}`}
            className="flex-shrink-0 w-[350px] md:w-[400px] bg-white border border-neutral-100 rounded-2xl p-8 md:p-10 flex flex-col"
            style={{ minHeight: "380px" }}
          >
            <p className="text-[#050505] text-base leading-[1.7] flex-1">
              "{testimonial.quote}"
            </p>
            <div className="mt-8 pt-6 border-t border-neutral-100">
              <p className="font-bold text-lg text-[#050505]">{testimonial.name}</p>
              <p className="text-sm text-neutral-500 mt-1">{testimonial.company}</p>
            </div>
          </div>
        ))}
      </motion.div>
    </section>
  );
}
