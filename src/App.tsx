import { useState, useRef, useEffect } from "react";
import { motion, useInView, Variants } from "framer-motion";
import Navbar from "./components/Navbar";
import Preloader from "./components/Preloader";
import ClipRevealText from "./components/ClipRevealText";
import WordFlipGSAP from "./components/WordFlipGSAP";
import AnimatedButton from "./components/AnimatedButton";
import TestimonialsGSAP from "./components/TestimonialsGSAP";
import InlineImageManifesto from "./components/InlineImageManifesto";
import PhotoStrip from "./components/PhotoStrip";
import Footer from "./components/Footer";
import GrainOverlay from "./components/GrainOverlay";
import LineReveal from "./components/LineReveal";
import { useHeroParallax, useStripeParallax } from "./hooks/useHeroParallax";
import { usePageMeta } from "./hooks/usePageMeta";
import { useI18n } from "./i18n/I18nProvider";
import { Link } from "react-router-dom";

const clientLogos = [
  { name: "FLATBURGER", style: "font-black tracking-tight" },
  { name: "Zonex", style: "font-serif italic" },
  { name: "EMBER COFFEE", style: "font-light tracking-[0.25em]" },
  { name: "Pulse", style: "font-bold tracking-wide" },
  { name: "STUDIO NORMA", style: "font-medium tracking-[0.15em]" },
];

const easeOutExpo = [0.22, 1, 0.36, 1] as const;

const staggerContainer: Variants = {
  initial: {},
  animate: { transition: { staggerChildren: 0.1 } },
};

const staggerChild: Variants = {
  initial: { opacity: 0, y: 30 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: easeOutExpo },
  },
};

function App() {
  const [isLoading, setIsLoading] = useState(true);
  const { t } = useI18n();

  usePageMeta({
    title: "thirtythree — Brand Building Agency Belgrade",
    description:
      "Belgrade-based brand, web and growth agency. We design distinctive identities and high-converting digital experiences for ambitious brands.",
  });

  const handlePreloaderComplete = () => setIsLoading(false);

  const aboutRef = useRef<HTMLElement>(null);
  const ctaRef = useRef<HTMLElement>(null);

  const aboutInView = useInView(aboutRef, { once: true, margin: "-15%" });
  const ctaInView = useInView(ctaRef, { once: true, margin: "-15%" });

  // GSAP scroll-linked hero parallax
  useHeroParallax(".hero-bg-image", ".hero-section");
  useStripeParallax(".stripe-container");

  const services = [
    {
      category: "Brand Strategy",
      items: [
        { number: "01", name: "Brand Identity Design" },
        { number: "02", name: "Visual Systems" },
        { number: "03", name: "Brand Guidelines" },
      ],
    },
    {
      category: "Web Development",
      items: [
        { number: "04", name: "Custom Websites" },
        { number: "05", name: "E-commerce" },
        { number: "06", name: "Web Applications" },
      ],
    },
    {
      category: "Growth Strategy",
      items: [
        { number: "07", name: "Digital Marketing" },
        { number: "08", name: "SEO & Content" },
        { number: "09", name: "Analytics & CRO" },
      ],
    },
  ];

  const featuredProjects = [
    {
      title: "FlatBurger",
      category: "Brand Identity, Web Design",
      image: "/images/flatburger-featured.svg",
      to: "/portfolio/flatburger",
    },
    {
      title: "Zonex",
      category: "Visual Identity, Marketing",
      image: "/images/zonex-featured.svg",
      to: "/portfolio/zonex",
    },
    {
      title: "Ember Coffee",
      category: "Visual Identity, Packaging",
      image: "https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=1200",
      to: "/portfolio/ember-coffee-house",
    },
    {
      title: "Aurora Finance",
      category: "Brand Identity, Web Design",
      image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=1200",
      to: "/portfolio",
    },
  ];

  return (
    <>
      {isLoading && <Preloader onComplete={handlePreloaderComplete} />}

      <div className="min-h-screen overflow-x-hidden">
        <GrainOverlay />
        <Navbar />

        {/* ============ HERO ============ */}
        <section className="hero-section relative h-screen flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1920&h=1080&fit=crop&q=80"
              alt=""
              className="hero-bg-image w-full h-full object-cover"
            />
            <div className="absolute inset-0 hero-overlay" />
          </div>

          <div className="relative z-10 text-center px-6 max-w-[1100px]">
            <h1 className="text-[clamp(3rem,9vw,7rem)] font-medium uppercase tracking-[-0.02em] leading-[0.9] text-white text-center mb-8">
              {!isLoading && (
                <ClipRevealText text="We Build Brands That Grow" delay={0.4} stagger={0.08} />
              )}
            </h1>

            <motion.p
              className="text-white/80 text-center text-[clamp(1rem,1.8vw,1.3rem)] max-w-[600px] mx-auto leading-relaxed mb-10"
              initial={{ opacity: 0, y: 25 }}
              animate={!isLoading ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 1.2, ease: easeOutExpo }}
            >
              {t("hero.subtitle")}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={!isLoading ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 1.5, ease: easeOutExpo }}
            >
              <AnimatedButton to="/contact" variant="white">
                Get In Touch
              </AnimatedButton>
            </motion.div>
          </div>
        </section>

        {/* ============ DIAGONAL STRIPES (GSAP scroll-linked) ============ */}
        <div className="stripe-container relative -mt-[14px] z-10 bg-white">
          <div className="hero-mask-bar w-full h-[3px] bg-white" style={{ transform: "skewY(-1.5deg)" }} />
          <div className="hero-mask-bar w-full h-[5px] bg-white mt-[2px]" style={{ transform: "skewY(-1.5deg)" }} />
          <div className="hero-mask-bar w-full h-[7px] bg-white mt-[2px]" style={{ transform: "skewY(-1.5deg)" }} />
        </div>

        {/* ============ CLIENT LOGOS ============ */}
        <section className="py-20 bg-white">
          <motion.p
            className="text-center text-sm font-semibold tracking-wide mb-10 text-neutral-400"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            OUR CLIENTS
          </motion.p>
          <motion.div
            className="flex items-center justify-center gap-8 md:gap-12 flex-wrap max-w-[1000px] mx-auto px-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: easeOutExpo }}
          >
            {clientLogos.map((logo, i) => (
              <motion.span
                key={logo.name}
                className={`text-lg md:text-xl text-neutral-300 hover:text-neutral-500 transition-colors whitespace-nowrap ${logo.style}`}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 0.5 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
              >
                {logo.name}
              </motion.span>
            ))}
          </motion.div>
        </section>

        {/* ============ WORD-FLIP (GSAP scroll-scrubbed) ============ */}
        <section className="py-32 md:py-40 px-6 text-center bg-white">
          <WordFlipGSAP lines={["Design-First.", "Strategy-Driven.", "Results-Focused."]} />
          <motion.div
            className="mt-12 mx-auto w-[180px] md:w-[200px] h-[240px] md:h-[260px] rounded-lg overflow-hidden"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: easeOutExpo }}
          >
            <img
              src="/Flat%20burger%20slike/IMG_6136.JPG"
              alt="Flat Burger"
              className="w-full h-full object-cover"
            />
          </motion.div>
          <motion.div
            className="text-2xl font-light text-neutral-400 mt-6"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            (↓)
          </motion.div>
          <motion.p
            className="font-serif text-[clamp(1rem,2vw,1.3rem)] text-center max-w-[700px] mx-auto mt-8 text-neutral-600 leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.4, ease: easeOutExpo }}
          >
            We combine strategic brand building, award-winning web design, and growth marketing for businesses that refuse to blend in.
          </motion.p>
        </section>

        {/* ============ ABOUT (GSAP LineReveal heading) ============ */}
        <section ref={aboutRef} id="about" className="py-24 md:py-40 bg-white">
          <div className="max-w-[1200px] mx-auto px-5 md:px-8 lg:px-16">
            <div className="grid md:grid-cols-2 gap-12 md:gap-20 items-center">
              <motion.div
                initial="initial"
                animate={aboutInView ? "animate" : "initial"}
                variants={staggerContainer}
              >
                <motion.div variants={staggerChild} className="flex items-center gap-3 mb-6">
                  <span className="w-2 h-2 bg-[#FFE500] rounded-full" />
                  <span className="text-xs uppercase tracking-tight text-neutral-500">About us</span>
                </motion.div>

                <LineReveal tag="h2" className="font-serif text-[clamp(2rem,4vw,3rem)] text-[#050505] mb-8 leading-tight">
                  <span className="block overflow-hidden">
                    <span className="reveal-line block">{t("about.title.main")}</span>
                  </span>
                  <span className="block overflow-hidden">
                    <span className="reveal-line block text-neutral-400">{t("about.title.em")}</span>
                  </span>
                </LineReveal>

                <motion.p variants={staggerChild} className="text-lg text-neutral-600 mb-8 leading-relaxed">
                  {t("about.p1")}
                </motion.p>

                <motion.div variants={staggerChild}>
                  <AnimatedButton to="/about" variant="outline-dark">
                    Learn About Us
                  </AnimatedButton>
                </motion.div>
              </motion.div>

              <motion.div
                className="rounded-xl overflow-hidden"
                initial={{ opacity: 0, y: 40 }}
                animate={aboutInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.9, delay: 0.2, ease: easeOutExpo }}
              >
                <img
                  src="/Flat%20burger%20slike/IMG_1642.JPG"
                  alt="Flat Burger Belgrade"
                  className="w-full h-auto object-cover"
                />
              </motion.div>
            </div>
          </div>
        </section>

        {/* ============ PORTFOLIO with hover marquee ============ */}
        <section id="work" className="py-24 md:py-40 bg-white">
          <div className="max-w-[1400px] mx-auto px-5 md:px-8 lg:px-16">
            <div className="mb-16 md:mb-24">
              <div className="flex items-center gap-3 mb-6">
                <span className="w-2 h-2 bg-blue-500 rounded-full" />
                <span className="text-xs uppercase tracking-tight text-neutral-500">Our Proud Selection</span>
              </div>
              <LineReveal tag="p" className="font-serif text-[clamp(1.5rem,3vw,2rem)] text-[#050505] max-w-2xl leading-relaxed">
                <span className="block overflow-hidden">
                  <span className="reveal-line block">The best work is born out of collaboration.</span>
                </span>
                <span className="block overflow-hidden">
                  <span className="reveal-line block">We work as an extension of your team.</span>
                </span>
              </LineReveal>
            </div>

            <div className="grid md:grid-cols-2 gap-6 md:gap-10">
              <div className="flex flex-col gap-10 md:gap-14">
                {featuredProjects.slice(0, 2).map((project, index) => (
                  <PortfolioCard key={project.title} project={project} index={index} aspectLeft={index === 0} />
                ))}
              </div>
              <div className="flex flex-col gap-10 md:gap-14 md:mt-32">
                {featuredProjects.slice(2, 4).map((project, index) => (
                  <PortfolioCard key={project.title} project={project} index={index + 2} aspectLeft={index !== 0} />
                ))}
              </div>
            </div>

            <div className="mt-16 md:mt-24 text-center">
              <AnimatedButton to="/portfolio" variant="outline-dark">
                View All Work
              </AnimatedButton>
            </div>
          </div>
        </section>

        <InlineImageManifesto />
        <PhotoStrip />

        {/* ============ SERVICES (GSAP LineReveal heading) ============ */}
        <section id="services" className="py-24 md:py-40 bg-white">
          <div className="max-w-[1200px] mx-auto px-5 md:px-8 lg:px-16">
            <div className="grid md:grid-cols-[1fr_280px] gap-12 items-start">
              <div>
                <div className="mb-16">
                  <div className="flex items-center gap-3 mb-6">
                    <span className="w-2 h-2 bg-[#FFE500] rounded-full" />
                    <span className="text-xs uppercase tracking-tight text-neutral-500">What we offer</span>
                  </div>
                  <LineReveal tag="p" className="font-serif text-[clamp(1.3rem,2.5vw,1.8rem)] text-[#050505] max-w-[700px] leading-relaxed">
                    <span className="block overflow-hidden">
                      <span className="reveal-line block">Whether your goal is to build a powerful brand,</span>
                    </span>
                    <span className="block overflow-hidden">
                      <span className="reveal-line block">reach new customers, or grow, we execute on</span>
                    </span>
                    <span className="block overflow-hidden">
                      <span className="reveal-line block">strategies that deliver measurable results.</span>
                    </span>
                  </LineReveal>
                </div>

                <div className="border-t border-neutral-200">
                  {services.map((category, catIndex) => (
                    <motion.div
                      key={category.category}
                      className="grid grid-cols-[140px_1fr] md:grid-cols-[180px_1fr] py-8 border-b border-neutral-200"
                      initial={{ opacity: 0, y: 30 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: "-10%" }}
                      transition={{ duration: 0.7, delay: catIndex * 0.1, ease: easeOutExpo }}
                    >
                      <span className="text-xs uppercase tracking-[0.15em] text-neutral-400 pt-1 font-medium">
                        {category.category}
                      </span>
                      <div className="space-y-3">
                        {category.items.map((item) => (
                          <p key={item.number} className="text-lg text-[#050505] group cursor-pointer hover:text-neutral-600 transition-colors">
                            <span className="text-neutral-400">({item.number})</span> {item.name}
                          </p>
                        ))}
                      </div>
                    </motion.div>
                  ))}
                </div>

                <div className="mt-12">
                  <AnimatedButton to="/services" variant="outline-dark">
                    View All Services
                  </AnimatedButton>
                </div>
              </div>

              <motion.div
                className="hidden md:block sticky top-32 rounded-xl overflow-hidden"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.9, delay: 0.2, ease: easeOutExpo }}
              >
                <img
                  src="/Flat%20burger%20slike/DSC_2577.JPEG"
                  alt="Flat Burger preparation"
                  className="w-full h-auto object-cover rounded-xl"
                />
              </motion.div>
            </div>
          </div>
        </section>

        {/* ============ WHY CHOOSE THIRTYTHREE ============ */}
        <section className="py-32 md:py-40 px-6 md:px-16 bg-white">
          <div className="max-w-[1100px] mx-auto text-center">
            <motion.p
              className="text-sm font-semibold tracking-tight text-neutral-400 mb-10"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              WHY CHOOSE THIRTYTHREE?
            </motion.p>
            <motion.h2
              className="text-[clamp(2rem,5.5vw,4.5rem)] font-medium uppercase leading-[1.12] tracking-[-0.02em] text-[#050505]"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, ease: easeOutExpo }}
            >
              The future of brand is{" "}
              <span className="inline-image mx-2 w-[100px] md:w-[130px] h-[60px] md:h-[75px]">
                <img
                  src="/Flat%20burger%20slike/4dde6d14-6ac6-4f87-a060-8cca0f9911f4.JPG"
                  alt="Flat Burger brand"
                  className="w-full h-full object-cover"
                />
              </span>{" "}
              design &amp;{" "}
              <span className="inline-image mx-2 w-[100px] md:w-[130px] h-[60px] md:h-[75px]">
                <img
                  src="/Flat%20burger%20slike/IMG_1632.JPG"
                  alt="Flat Burger team"
                  className="w-full h-full object-cover"
                />
              </span>{" "}
              smart development. We do both!
            </motion.h2>
          </div>
        </section>

        {/* ============ TESTIMONIALS (GSAP auto-scroll) ============ */}
        <TestimonialsGSAP />

        {/* ============ CTA (GSAP LineReveal heading) ============ */}
        <section ref={ctaRef} id="contact" className="relative py-32 md:py-48 overflow-hidden">
          <div className="absolute inset-0">
            <img
              src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=1920&h=1080&fit=crop&q=80"
              alt=""
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/50" />
          </div>

          <div className="relative z-10 text-center max-w-[900px] mx-auto px-6">
            <LineReveal tag="h2" className="text-white text-[clamp(2.5rem,6vw,5rem)] font-medium uppercase leading-[1.0] mb-6">
              <span className="block overflow-hidden">
                <span className="reveal-line block">Ready To Invest</span>
              </span>
              <span className="block overflow-hidden">
                <span className="reveal-line block text-[#FFE500]">In What Matters?</span>
              </span>
            </LineReveal>
            <motion.p
              className="text-white/70 text-lg md:text-xl mb-10 max-w-[650px] mx-auto leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.2, ease: easeOutExpo }}
            >
              Stop overthinking your brand's next move. Whether it's a full rebrand, a website that actually converts, or a growth strategy that works — say hi, and we'll take it from here.
            </motion.p>
            <motion.div
              className="flex flex-col sm:flex-row gap-4 justify-center"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.4, ease: easeOutExpo }}
            >
              <AnimatedButton to="/contact" variant="white">
                Get In Touch
              </AnimatedButton>
              <AnimatedButton to="/book" variant="yellow">
                Book A Call
              </AnimatedButton>
            </motion.div>
          </div>
        </section>

        <Footer />
      </div>
    </>
  );
}

function PortfolioCard({
  project,
  index,
  aspectLeft,
}: {
  project: { title: string; category: string; image: string; to: string };
  index: number;
  aspectLeft: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10%" }}
      transition={{ duration: 0.9, delay: (index % 2) * 0.15, ease: [0.22, 1, 0.36, 1] }}
    >
      <Link to={project.to} className="portfolio-card group block">
        <div className={`relative ${aspectLeft ? "aspect-[3/4]" : "aspect-[4/3]"} rounded-lg overflow-hidden`}>
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
          />
          <div className="darken" />
          {/* VIEW PROJECT marquee on hover */}
          <div className="portfolio-marquee">
            <div className="flex gap-6 animate-marquee whitespace-nowrap">
              {Array(8)
                .fill(null)
                .map((_, i) => (
                  <span key={i} className="text-white text-xs uppercase tracking-[0.2em] font-medium">
                    T &middot; VIEW PROJECT
                  </span>
                ))}
            </div>
          </div>
        </div>
        <div className="mt-5 flex justify-between items-start">
          <div>
            <h3 className="font-serif text-2xl md:text-[29px] font-medium text-[#050505] mb-1">
              {project.title}
            </h3>
            <p className="text-sm text-neutral-500">{project.category}</p>
          </div>
          <span className="text-sm text-neutral-400 font-medium mt-1">
            ({String(index + 1).padStart(2, "0")})
          </span>
        </div>
      </Link>
    </motion.div>
  );
}

export default App;
