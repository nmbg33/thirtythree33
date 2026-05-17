import { useState, useRef, useEffect } from "react";
import { motion, useInView, Variants } from "framer-motion";
import Navbar from "./components/Navbar";
import Preloader from "./components/Preloader";
import BlurRevealText from "./components/BlurRevealText";
import HeroScrollHint from "./components/HeroScrollHint";
import SectionLabel from "./components/SectionLabel";
import WordFlipGSAP from "./components/WordFlipGSAP";
import AnimatedButton from "./components/AnimatedButton";
import TestimonialsGSAP from "./components/TestimonialsGSAP";
import InlineImageManifesto from "./components/InlineImageManifesto";
import PhotoStrip from "./components/PhotoStrip";
import Footer from "./components/Footer";
import SmartImage from "./components/SmartImage";
import GrainOverlay from "./components/GrainOverlay";
import LineReveal from "./components/LineReveal";
import { useHeroParallax, useStripeParallax } from "./hooks/useHeroParallax";
import { useInlineImageParallax } from "./hooks/useInlineImageParallax";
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
    ogImage: "/og-image.jpg",
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "WebSite",
        name: "thirtythree",
        url: "https://thirtythree.agency",
        potentialAction: {
          "@type": "SearchAction",
          target: "https://thirtythree.agency/portfolio?q={search_term_string}",
          "query-input": "required name=search_term_string",
        },
      },
      {
        "@context": "https://schema.org",
        "@type": "ProfessionalService",
        name: "thirtythree",
        image: "https://thirtythree.agency/og-image.jpg",
        url: "https://thirtythree.agency",
        telephone: "",
        email: "thirtythree.office@gmail.com",
        address: {
          "@type": "PostalAddress",
          addressLocality: "Belgrade",
          addressCountry: "RS",
        },
        areaServed: "Worldwide",
        priceRange: "€€€",
        sameAs: [
          "https://instagram.com/thirtythree.agency",
          "https://www.linkedin.com/company/thirtythree-agency",
        ],
      },
      {
        "@context": "https://schema.org",
        "@type": "ItemList",
        name: "Selected work",
        itemListElement: [
          { "@type": "ListItem", position: 1, url: "https://thirtythree.agency/portfolio/flatburger", name: "FlatBurger" },
          { "@type": "ListItem", position: 2, url: "https://thirtythree.agency/portfolio/zonex", name: "Zonex" },
          { "@type": "ListItem", position: 3, url: "https://thirtythree.agency/portfolio/ember-coffee-house", name: "Ember Coffee" },
          { "@type": "ListItem", position: 4, url: "https://thirtythree.agency/portfolio/studio-norma", name: "Studio Norma" },
          { "@type": "ListItem", position: 5, url: "https://thirtythree.agency/portfolio/pulse-campaign", name: "Pulse Campaign" },
        ],
      },
    ],
  });

  const handlePreloaderComplete = () => setIsLoading(false);

  const aboutRef = useRef<HTMLElement>(null);
  const ctaRef = useRef<HTMLElement>(null);

  const aboutInView = useInView(aboutRef, { once: true, margin: "-15%" });
  const ctaInView = useInView(ctaRef, { once: true, margin: "-15%" });

  // GSAP scroll-linked hero parallax
  useHeroParallax(".hero-bg-image", ".hero-section");
  useStripeParallax(".stripe-container");
  useInlineImageParallax(".inline-image");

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
        <main id="main" tabIndex={-1} className="focus:outline-none">

        {/* ============ HERO ============ */}
        <section className="hero-section relative h-screen flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1600&h=900&fit=crop&q=75"
              srcSet="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=960&h=540&fit=crop&q=70 960w, https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1600&h=900&fit=crop&q=75 1600w, https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1920&h=1080&fit=crop&q=78 1920w"
              sizes="100vw"
              alt=""
              loading="eager"
              decoding="sync"
              // @ts-expect-error fetchpriority is not yet in React TS lib
              fetchpriority="high"
              className="hero-bg-image w-full h-full object-cover"
            />
            <div className="absolute inset-0 hero-overlay" />
          </div>

          <div className="relative z-10 text-center px-6 max-w-[1100px]">
            <h1 className="text-[clamp(3rem,9vw,7rem)] font-medium uppercase tracking-[-0.02em] leading-[0.9] text-white text-center mb-8">
              {!isLoading && (
                <BlurRevealText text="We Build Brands That Grow" delay={0.3} stagger={0.07} />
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

          <HeroScrollHint />
        </section>

        {/* ============ DIAGONAL STRIPES (GSAP scroll-linked) ============ */}
        <div className="stripe-container relative -mt-[14px] z-10 bg-white">
          <div className="hero-mask-bar w-full h-[3px] bg-white" style={{ transform: "skewY(-1.5deg)" }} />
          <div className="hero-mask-bar w-full h-[2px] bg-[#FFE500]" style={{ transform: "skewY(-1.5deg)" }} />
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
            <SmartImage
              slug="img-6136"
              alt="Flat Burger"
              sizes="(min-width: 768px) 200px, 180px"
              className="w-full h-full"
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
                <motion.div variants={staggerChild} className="mb-6">
                  <SectionLabel number="02" label="About us" />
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
                <SmartImage
                  slug="img-1642"
                  alt="Flat Burger Belgrade"
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="w-full h-auto"
                />
              </motion.div>
            </div>
          </div>
        </section>

        {/* ============ PORTFOLIO with hover marquee ============ */}
        <section id="work" className="py-24 md:py-40 bg-white">
          <div className="max-w-[1400px] mx-auto px-5 md:px-8 lg:px-16">
            <div className="mb-16 md:mb-24">
              <SectionLabel number="03" label="Selected work" dotColor="#3B82F6" className="mb-6" />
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
                  <SectionLabel number="04" label="What we offer" className="mb-6" />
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
                <SmartImage
                  slug="dsc-2577"
                  alt="Flat Burger preparation"
                  sizes="(min-width: 768px) 280px, 100vw"
                  className="w-full h-auto rounded-xl"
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
                <SmartImage
                  slug="4dde6d14-6ac6-4f87-a060-8cca0f9911f4"
                  alt="Flat Burger brand"
                  sizes="(min-width: 768px) 130px, 100px"
                  className="w-full h-full"
                />
              </span>{" "}
              design &amp;{" "}
              <span className="inline-image mx-2 w-[100px] md:w-[130px] h-[60px] md:h-[75px]">
                <SmartImage
                  slug="img-1632"
                  alt="Flat Burger team"
                  sizes="(min-width: 768px) 130px, 100px"
                  className="w-full h-full"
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
              src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=1600&h=900&fit=crop&q=75"
              srcSet="https://images.unsplash.com/photo-1497366216548-37526070297c?w=960&h=540&fit=crop&q=70 960w, https://images.unsplash.com/photo-1497366216548-37526070297c?w=1600&h=900&fit=crop&q=75 1600w"
              sizes="100vw"
              alt=""
              loading="lazy"
              decoding="async"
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

        </main>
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
      <Link
        to={project.to}
        className="portfolio-card group block"
        data-cursor
        data-cursor-text="View"
      >
        <div
          className={`relative ${aspectLeft ? "aspect-[3/4]" : "aspect-[4/3]"} rounded-lg overflow-hidden bg-neutral-100`}
        >
          <img
            src={project.image}
            alt={project.title}
            loading="lazy"
            decoding="async"
            className="portfolio-img w-full h-full object-cover transition-[transform,filter] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06] group-hover:saturate-[1.08] group-hover:contrast-[1.04]"
          />
          <div className="darken" />
          {/* Animated number tag */}
          <span className="absolute top-4 left-4 z-10 text-[10px] uppercase tracking-[0.25em] text-white font-mono opacity-80">
            {String(index + 1).padStart(2, "0")} / 04
          </span>
          {/* VIEW PROJECT marquee on hover */}
          <div className="portfolio-marquee">
            <div className="flex gap-6 animate-marquee whitespace-nowrap">
              {Array(8)
                .fill(null)
                .map((_, i) => (
                  <span
                    key={i}
                    className="text-white text-xs uppercase tracking-[0.2em] font-medium"
                  >
                    {project.title} &middot; View Project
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
          <span className="text-sm text-neutral-400 font-medium mt-1 font-mono">
            ↗
          </span>
        </div>
      </Link>
    </motion.div>
  );
}

export default App;
