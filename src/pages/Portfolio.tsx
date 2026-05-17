import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import CTASection from "../components/CTASection";
import AnimatedButton from "../components/AnimatedButton";
import LineReveal from "../components/LineReveal";
import { usePageMeta } from "../hooks/usePageMeta";

const easeOutExpo = [0.22, 1, 0.36, 1] as const;

const projects = [
  {
    title: "FlatBurger",
    category: "Brand Identity, Web Design, Marketing",
    image: "/images/flatburger-featured.svg",
    to: "/portfolio/flatburger",
  },
  {
    title: "Zonex Inženjering",
    category: "Web Design, Visual Identity",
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
  {
    title: "Studio Norma",
    category: "Brand Strategy, Web Design",
    image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=1200",
    to: "/portfolio/studio-norma",
  },
  {
    title: "Pulse Campaign",
    category: "Digital Marketing, Growth",
    image: "https://images.unsplash.com/photo-1553877522-43269d4ea984?w=1200",
    to: "/portfolio/pulse-campaign",
  },
];

function PortfolioCard({
  project,
  index,
  isLeft,
}: {
  project: (typeof projects)[0];
  index: number;
  isLeft: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10%" }}
      transition={{ duration: 0.9, delay: (index % 2) * 0.15, ease: easeOutExpo }}
    >
      <Link to={project.to} className="portfolio-card group block">
        <div
          className={`relative ${isLeft ? "aspect-[3/4]" : "aspect-[4/3]"} rounded-lg overflow-hidden`}
        >
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
          />
          <div className="darken" />
          <div className="portfolio-marquee">
            <div className="flex gap-6 animate-marquee whitespace-nowrap">
              {Array(8)
                .fill(null)
                .map((_, i) => (
                  <span
                    key={i}
                    className="text-white text-xs uppercase tracking-[0.2em] font-medium"
                  >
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

export default function Portfolio() {
  usePageMeta({
    title: "Work — Selected projects",
    description:
      "Selected case studies from thirtythree: brand identity, web design, and growth campaigns for FlatBurger, Zonex, Ember Coffee and more.",
  });

  return (
    <div className="min-h-screen overflow-x-hidden bg-white">
      <Navbar />

      {/* White hero — matching reference Work page */}
      <section className="pt-40 pb-20 px-6 md:px-16 bg-white">
        <div className="max-w-[1400px] mx-auto">
          <div className="flex items-start justify-between mb-16">
            <h1 className="text-[clamp(3rem,8vw,7rem)] font-bold uppercase tracking-[-0.02em] leading-[0.9] text-[#050505]">
              Some Work
            </h1>
            <span className="text-[clamp(3rem,8vw,7rem)] font-bold text-neutral-200">
              ({String(projects.length).padStart(2, "0")})
            </span>
          </div>
          <LineReveal
            tag="p"
            className="font-serif text-[clamp(1.2rem,2.5vw,1.8rem)] leading-relaxed max-w-[800px] text-[#050505]"
          >
            <span className="block overflow-hidden">
              <span className="reveal-line block">
                We believe the best results are born out of collaboration.
              </span>
            </span>
            <span className="block overflow-hidden">
              <span className="reveal-line block">
                We work as an extension of your team.
              </span>
            </span>
          </LineReveal>
        </div>
      </section>

      {/* Asymmetric project grid */}
      <section className="px-6 md:px-16 pb-32 bg-white">
        <div className="max-w-[1400px] mx-auto grid md:grid-cols-2 gap-6 md:gap-10">
          {/* Left column */}
          <div className="flex flex-col gap-10 md:gap-14">
            {projects
              .filter((_, i) => i % 2 === 0)
              .map((project, i) => (
                <PortfolioCard
                  key={project.title}
                  project={project}
                  index={i * 2}
                  isLeft={i % 2 === 0}
                />
              ))}
          </div>
          {/* Right column — offset */}
          <div className="flex flex-col gap-10 md:gap-14 md:mt-32">
            {projects
              .filter((_, i) => i % 2 === 1)
              .map((project, i) => (
                <PortfolioCard
                  key={project.title}
                  project={project}
                  index={i * 2 + 1}
                  isLeft={i % 2 !== 0}
                />
              ))}
          </div>
        </div>

        <div className="mt-16 md:mt-24 text-center">
          <AnimatedButton to="/contact" variant="outline-dark">
            Get In Touch
          </AnimatedButton>
        </div>
      </section>

      <CTASection />
      <Footer />
    </div>
  );
}
