import { useEffect, useRef } from "react";
import { gsap } from "../lib/gsap";
import { useI18n } from "../i18n/I18nProvider";
import SectionLabel from "./SectionLabel";

interface Testimonial {
  id: number;
  quote: string;
  name: string;
  company: string;
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    quote:
      "Working with thirtythree transformed our brand completely. Their strategic approach and attention to detail exceeded all expectations.",
    name: "Marko Petrović",
    company: "FlatBurger",
  },
  {
    id: 2,
    quote:
      "The team delivered a website that not only looks stunning but performs exceptionally. Our conversion rates increased by 40% within the first month.",
    name: "Ana Jovanović",
    company: "Zonex",
  },
  {
    id: 3,
    quote:
      "Their creative vision and technical expertise are unmatched. They understood our vision from day one and brought it to life beautifully.",
    name: "Stefan Nikolić",
    company: "Ember Coffee",
  },
  {
    id: 4,
    quote:
      "Professional, creative, and incredibly dedicated. thirtythree is the partner every ambitious brand needs.",
    name: "Jelena Marković",
    company: "Studio Norma",
  },
  {
    id: 5,
    quote:
      "From strategy to execution, every step was handled with care. The results speak for themselves - our brand has never been stronger.",
    name: "Nikola Savić",
    company: "Pulse Campaign",
  },
];

// Editorial color cycle
const colors = ["#69B16A", "#F7F7F1", "#FEF073", "#ECC8EB", "#5A92E7"];

/**
 * Auto-scrolling testimonial carousel with pointer drag scrubbing.
 * - GSAP modifier wraps x for seamless loop
 * - Pointer drag lets users override scroll position; on release auto-scroll resumes
 * - Card hover lifts + rotates subtly
 */
export default function TestimonialsGSAP() {
  useI18n();
  const containerRef = useRef<HTMLDivElement>(null);
  const tweenRef = useRef<gsap.core.Tween | null>(null);

  const doubled = [...testimonials, ...testimonials];

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const totalWidth = container.scrollWidth / 2;

    tweenRef.current = gsap.to(container, {
      x: -totalWidth,
      duration: 45,
      ease: "none",
      repeat: -1,
      modifiers: {
        x: gsap.utils.unitize((x) => parseFloat(x) % totalWidth),
      },
    });

    let isDragging = false;
    let startX = 0;
    let startTranslate = 0;

    const getCurrentX = () => {
      const matrix = window.getComputedStyle(container).transform;
      if (matrix === "none") return 0;
      const match = matrix.match(/matrix.*\((.+)\)/);
      if (!match) return 0;
      const values = match[1].split(", ");
      return parseFloat(values[values.length - 2]) || 0;
    };

    const onDown = (e: PointerEvent) => {
      isDragging = true;
      startX = e.clientX;
      startTranslate = getCurrentX();
      tweenRef.current?.pause();
      container.setPointerCapture(e.pointerId);
      container.classList.add("cursor-grabbing");
    };

    const onMove = (e: PointerEvent) => {
      if (!isDragging) return;
      const dx = e.clientX - startX;
      let next = startTranslate + dx;
      // Wrap manually to keep loop seamless
      while (next < -totalWidth) next += totalWidth;
      while (next > 0) next -= totalWidth;
      gsap.set(container, { x: next });
    };

    const onUp = (e: PointerEvent) => {
      if (!isDragging) return;
      isDragging = false;
      container.releasePointerCapture(e.pointerId);
      container.classList.remove("cursor-grabbing");
      // Resume auto-scroll from current position
      const currentX = getCurrentX();
      tweenRef.current?.kill();
      tweenRef.current = gsap.to(container, {
        x: currentX - totalWidth,
        duration: 45,
        ease: "none",
        repeat: -1,
        modifiers: {
          x: gsap.utils.unitize((x) => parseFloat(x) % totalWidth),
        },
      });
    };

    const onEnter = () => {
      if (!isDragging) tweenRef.current?.pause();
    };
    const onLeave = () => {
      if (!isDragging) tweenRef.current?.resume();
    };

    container.addEventListener("pointerdown", onDown);
    container.addEventListener("pointermove", onMove);
    container.addEventListener("pointerup", onUp);
    container.addEventListener("pointercancel", onUp);
    container.addEventListener("mouseenter", onEnter);
    container.addEventListener("mouseleave", onLeave);

    return () => {
      tweenRef.current?.kill();
      container.removeEventListener("pointerdown", onDown);
      container.removeEventListener("pointermove", onMove);
      container.removeEventListener("pointerup", onUp);
      container.removeEventListener("pointercancel", onUp);
      container.removeEventListener("mouseenter", onEnter);
      container.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  return (
    <section className="py-32 overflow-hidden bg-white">
      <div className="px-6 md:px-16 max-w-[1200px] mx-auto mb-12">
        <SectionLabel number="05" label="Testimonials" className="mb-6" />
        <h2 className="font-serif text-[clamp(2rem,4vw,3.5rem)] text-[#050505] max-w-[700px] leading-[1.05]">
          Words from people who trusted us with their story.
        </h2>
      </div>

      <div
        ref={containerRef}
        className="flex gap-5 cursor-grab select-none touch-pan-y"
        style={{ width: "max-content", willChange: "transform" }}
        data-cursor
        data-cursor-text="Drag"
      >
        {doubled.map((t, i) => (
          <div
            key={`${t.id}-${i}`}
            className="testimonial-tile flex-shrink-0 w-[340px] md:w-[390px] p-8 flex flex-col justify-between rounded-2xl transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:rotate-[-0.4deg] hover:shadow-[0_24px_60px_-20px_rgba(0,0,0,0.18)]"
            style={{
              backgroundColor: colors[i % colors.length],
              minHeight: "420px",
            }}
          >
            <div>
              <span
                aria-hidden="true"
                className="block font-serif text-[5rem] leading-[0.7] text-[#050505]/30 mb-2"
                style={{ fontFamily: '"DM Serif Display", Georgia, serif' }}
              >
                “
              </span>
              <p className="text-[15px] leading-[1.7] text-[#050505]">{t.quote}</p>
            </div>
            <div className="mt-8 pt-6 border-t border-black/10">
              <p className="font-bold text-lg text-[#050505]">{t.name}</p>
              <p className="text-sm text-[#050505]/70 mt-1">{t.company}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
