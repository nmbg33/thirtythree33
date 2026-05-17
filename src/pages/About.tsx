import { useRef, useEffect } from "react";
import { motion, useInView } from "framer-motion";
import SubpageLayout from "../components/SubpageLayout";
import SubpageHero from "../components/SubpageHero";
import WordFlipGSAP from "../components/WordFlipGSAP";
import AnimatedButton from "../components/AnimatedButton";
import { usePageMeta } from "../hooks/usePageMeta";
import gsap from "gsap";

const easeOutExpo = [0.22, 1, 0.36, 1] as const;

interface StatDef {
  num: string;
  value: number;
  suffix: string;
  label: string;
}

const stats: StatDef[] = [
  { num: "01", value: 50, suffix: "+", label: "Projects Delivered" },
  { num: "02", value: 30, suffix: "+", label: "Happy Clients" },
  { num: "03", value: 4, suffix: "", label: "Countries Served" },
  { num: "04", value: 5, suffix: "+", label: "Years Experience" },
];

function AnimatedStatNumber({
  value,
  suffix,
  isInView,
}: {
  value: number;
  suffix: string;
  isInView: boolean;
}) {
  const ref = useRef<HTMLSpanElement>(null);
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
      <span ref={ref}>0</span>
      {suffix}
    </span>
  );
}

const values = [
  {
    num: "01",
    title: "DESIGN OBSESSED",
    text: "We sweat the pixels. Every detail matters — from typography to micro-interactions. Good enough is never good enough.",
  },
  {
    num: "02",
    title: "STRATEGY FIRST",
    text: "Beautiful design without strategy is art. We make sure every creative decision is backed by business logic and data.",
  },
  {
    num: "03",
    title: "NO BULLSHIT",
    text: "Honest, direct communication. No jargon, no hiding behind deliverables. If something isn't working, you'll know.",
  },
  {
    num: "04",
    title: "OWN IT",
    text: "We take full ownership of outcomes. Your success is our success. We don't make excuses — we make solutions.",
  },
];

const processSteps = [
  {
    num: "01",
    title: "Discover",
    text: "Deep research, audits, and market insight to inform every decision.",
  },
  {
    num: "02",
    title: "Strategy",
    text: "Together we determine the route. You bring market knowledge, we add direction.",
  },
  {
    num: "03",
    title: "Design & Build",
    text: "Modern aesthetics, advanced typography, and lightning-fast development.",
  },
  {
    num: "04",
    title: "Launch & Grow",
    text: "Continuous optimization, content strategy, and campaigns that compound results.",
  },
];

export default function About() {
  usePageMeta({
    title: "About — Belgrade's creative powerhouse",
    description:
      "Founded in Belgrade, thirtythree is a team of strategists, designers and developers building brands that compete on the world stage.",
  });

  const storyRef = useRef<HTMLElement>(null);
  const statsRef = useRef<HTMLElement>(null);
  const processRef = useRef<HTMLElement>(null);
  const valuesRef = useRef<HTMLElement>(null);

  const storyInView = useInView(storyRef, { once: true, margin: "-10%" });
  const statsInView = useInView(statsRef, { once: true, margin: "-10%" });
  const processInView = useInView(processRef, { once: true, margin: "-10%" });
  const valuesInView = useInView(valuesRef, { once: true, margin: "-10%" });

  return (
    <SubpageLayout>
      <SubpageHero
        label="About Us"
        title="About thirtythree"
        subtitle="Belgrade-based brand agency building identities that stand out and scale up."
        backgroundImage="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1920&h=1080&fit=crop&q=80"
      />

      {/* Our Story */}
      <section ref={storyRef} className="py-24 md:py-40 bg-white">
        <div className="max-w-[1200px] mx-auto px-5 md:px-8 lg:px-16">
          <div className="grid md:grid-cols-2 gap-12 md:gap-20">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={storyInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, ease: easeOutExpo }}
            >
              <h2 className="font-serif text-[clamp(2rem,4vw,3rem)] text-[#050505] leading-[1.2]">
                We believe in the power of design to transform businesses.
              </h2>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={storyInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.15, ease: easeOutExpo }}
              className="space-y-6"
            >
              <p className="text-neutral-600 leading-relaxed text-lg">
                Founded in Belgrade, thirtythree is a brand building agency that
                partners with ambitious businesses to create distinctive identities
                and digital experiences. We combine strategic thinking with
                cutting-edge design and development.
              </p>
              <p className="text-neutral-600 leading-relaxed text-lg">
                Our approach is simple: understand deeply, think strategically,
                execute flawlessly. We don't just make things look good — we
                make them work.
              </p>
              <div className="pt-4">
                <AnimatedButton to="/contact" variant="outline-dark">
                  Get in touch
                </AnimatedButton>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Row */}
      <section
        ref={statsRef}
        className="py-20 px-6 md:px-16 border-t border-b border-neutral-100 bg-white"
      >
        <div className="max-w-[1200px] mx-auto grid grid-cols-2 md:grid-cols-4 gap-12">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              className="text-center"
              initial={{ opacity: 0, y: 30 }}
              animate={statsInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: i * 0.1, ease: easeOutExpo }}
            >
              <p className="text-xs text-neutral-400 uppercase tracking-[0.15em] mb-3">
                ({stat.num})
              </p>
              <p className="text-[clamp(2.5rem,5vw,4rem)] font-bold tracking-tight text-[#050505]">
                <AnimatedStatNumber
                  value={stat.value}
                  suffix={stat.suffix}
                  isInView={statsInView}
                />
              </p>
              <p className="text-sm text-neutral-500 mt-2 uppercase tracking-[0.1em]">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Our Values */}
      <section ref={valuesRef} className="py-24 md:py-40 bg-white">
        <div className="max-w-[1200px] mx-auto px-5 md:px-8 lg:px-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={valuesInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, ease: easeOutExpo }}
            className="mb-16 md:mb-24"
          >
            <div className="flex items-center gap-3 mb-6">
              <span className="w-2 h-2 bg-[#FFE500] rounded-full" />
              <span className="text-xs uppercase tracking-[0.2em] text-neutral-500">
                Our Values
              </span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-[#050505]">
              What We Stand For
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-x-16 gap-y-12">
            {values.map((value, i) => (
              <motion.div
                key={value.num}
                className="border-t border-neutral-200 pt-8"
                initial={{ opacity: 0, y: 30 }}
                animate={valuesInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.7, delay: i * 0.1, ease: easeOutExpo }}
              >
                <span className="text-sm text-neutral-400 font-medium">
                  ({value.num})
                </span>
                <h3 className="text-xl font-bold text-[#050505] mt-3 mb-3 tracking-tight">
                  {value.title}
                </h3>
                <p className="text-neutral-500 leading-relaxed">{value.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Process */}
      <section ref={processRef} className="py-24 md:py-40 bg-neutral-50">
        <div className="max-w-[1200px] mx-auto px-5 md:px-8 lg:px-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={processInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, ease: easeOutExpo }}
            className="mb-16 md:mb-24"
          >
            <div className="flex items-center gap-3 mb-6">
              <span className="w-2 h-2 bg-[#FFE500] rounded-full" />
              <span className="text-xs uppercase tracking-[0.2em] text-neutral-500">
                Our Process
              </span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-[#050505]">
              How We Work
            </h2>
          </motion.div>

          <div>
            {processSteps.map((step, i) => (
              <motion.div
                key={step.num}
                className="grid md:grid-cols-[80px_200px_1fr] gap-6 py-10 border-b border-neutral-200"
                initial={{ opacity: 0, y: 30 }}
                animate={processInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.7, delay: i * 0.08, ease: easeOutExpo }}
              >
                <span className="text-sm text-neutral-400 font-medium">
                  ({step.num})
                </span>
                <h3 className="text-xl font-semibold text-[#050505]">
                  {step.title}
                </h3>
                <p className="text-neutral-500 leading-relaxed">{step.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-24 md:py-32 bg-white">
        <div className="max-w-[1200px] mx-auto px-5 md:px-8 lg:px-16 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: easeOutExpo }}
          >
            <p className="text-xs uppercase tracking-[0.2em] text-neutral-500 mb-6">
              The Team
            </p>
            <h2 className="font-serif text-[clamp(2rem,4vw,3rem)] text-[#050505] mb-4">
              The Faces Behind thirtythree
            </h2>
            <p className="text-neutral-500 max-w-lg mx-auto mb-12">
              A small but mighty team of strategists, designers, and developers
              united by a passion for exceptional work.
            </p>

            <div className="flex justify-center">
              <div className="text-center">
                <div className="w-32 h-32 bg-neutral-200 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <span className="text-4xl font-bold text-neutral-400">NP</span>
                </div>
                <h3 className="font-semibold text-[#050505]">Nemanja Petrović</h3>
                <p className="text-sm text-neutral-500">
                  Founder & Creative Director
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Statement */}
      <section className="py-32 md:py-40 px-6 md:px-16 bg-white text-center border-t border-neutral-100">
        <WordFlipGSAP
          lines={["Design-First.", "Strategy-Driven.", "Belgrade-Based."]}
        />
      </section>
    </SubpageLayout>
  );
}
