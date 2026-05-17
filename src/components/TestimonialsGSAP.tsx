import { useEffect, useRef } from "react";
import { gsap } from "../lib/gsap";
import { useI18n } from "../i18n/I18nProvider";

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

// Color cycle matching reference
const colors = ["#69B16A", "#F7F7F1", "#FEF073", "#ECC8EB", "#5A92E7"];

/**
 * GSAP-powered testimonial carousel
 * Auto-scrolls infinitely, pauses on hover
 * Colored cards matching the reference site
 */
export default function TestimonialsGSAP() {
  const { t } = useI18n();
  const containerRef = useRef<HTMLDivElement>(null);
  const tweenRef = useRef<gsap.core.Tween | null>(null);

  // Duplicate testimonials for seamless loop
  const doubled = [...testimonials, ...testimonials];

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Calculate total width for seamless loop
    const totalWidth = container.scrollWidth / 2;

    // Create GSAP auto-scroll animation
    tweenRef.current = gsap.to(container, {
      x: -totalWidth,
      duration: 40,
      ease: "none",
      repeat: -1,
      modifiers: {
        x: gsap.utils.unitize((x) => parseFloat(x) % totalWidth),
      },
    });

    // Pause on hover
    const handleMouseEnter = () => tweenRef.current?.pause();
    const handleMouseLeave = () => tweenRef.current?.resume();

    container.addEventListener("mouseenter", handleMouseEnter);
    container.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      tweenRef.current?.kill();
      container.removeEventListener("mouseenter", handleMouseEnter);
      container.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  return (
    <section className="py-32 overflow-hidden bg-white">
      {/* Header */}
      <div className="px-6 md:px-16 max-w-[1200px] mx-auto mb-12">
        <h2 className="font-serif text-[clamp(2rem,4vw,3.5rem)] text-[#050505]">
          Testimonials
        </h2>
      </div>

      {/* GSAP Carousel */}
      <div
        ref={containerRef}
        className="flex gap-5 cursor-grab active:cursor-grabbing"
        style={{ width: "max-content" }}
      >
        {doubled.map((testimonial, i) => (
          <div
            key={`${testimonial.id}-${i}`}
            className="flex-shrink-0 w-[340px] md:w-[390px] p-8 flex flex-col justify-between rounded-none"
            style={{
              backgroundColor: colors[i % colors.length],
              minHeight: "420px",
            }}
          >
            <p className="text-[15px] leading-[1.7] text-[#050505]">
              "{testimonial.quote}"
            </p>
            <div className="mt-8 pt-6 border-t border-black/10">
              <p className="font-bold text-lg text-[#050505]">{testimonial.name}</p>
              <p className="text-sm text-[#050505]/70 mt-1">{testimonial.company}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
