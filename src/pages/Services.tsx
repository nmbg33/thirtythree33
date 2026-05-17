import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Link } from "react-router-dom";
import SubpageLayout from "../components/SubpageLayout";
import SubpageHero from "../components/SubpageHero";
import WordFlipGSAP from "../components/WordFlipGSAP";
import AnimatedButton from "../components/AnimatedButton";
import { usePageMeta } from "../hooks/usePageMeta";

const easeOutExpo = [0.22, 1, 0.36, 1] as const;

interface ServiceItem {
  number: string;
  title: string;
  description: string;
}

interface ServiceCategory {
  name: string;
  intro: string;
  link: string;
  services: ServiceItem[];
}

const serviceCategories: ServiceCategory[] = [
  {
    name: "Brand Strategy",
    intro:
      "We build brands from the ground up — positioning, identity, and systems that create lasting market advantage.",
    link: "/services/brand",
    services: [
      { number: "01", title: "Brand Positioning", description: "Define your brand's unique position in the market and develop strategies that resonate with your target audience." },
      { number: "02", title: "Brand Identity", description: "Craft compelling narratives and distinctive voice that connect emotionally with your customers." },
      { number: "03", title: "Visual Systems", description: "Design comprehensive visual systems including logos, colors, typography, and brand guidelines." },
      { number: "04", title: "Brand Guidelines", description: "Create scalable brand systems with clear documentation for consistent application." },
    ],
  },
  {
    name: "Web Development",
    intro:
      "Cutting-edge web experiences that convert. From custom sites to full applications — built for performance and impact.",
    link: "/services/web",
    services: [
      { number: "05", title: "Custom Websites", description: "Modern, performant web applications built with React, TypeScript, and cutting-edge technologies." },
      { number: "06", title: "E-commerce", description: "Flexible content management with headless CMS solutions and static site generation." },
      { number: "07", title: "Web Applications", description: "Engaging micro-interactions, smooth animations, and immersive 3D experiences." },
      { number: "08", title: "SEO & Performance", description: "Built-in accessibility standards, SEO best practices, and comprehensive analytics." },
    ],
  },
  {
    name: "Growth Strategy",
    intro:
      "Data-driven campaigns and content strategies that scale your business exponentially. Marketing that actually works.",
    link: "/services/growth",
    services: [
      { number: "09", title: "Content Marketing", description: "Strategic content planning and production that attracts and engages your target audience." },
      { number: "10", title: "CRO & Analytics", description: "Optimize user journeys and conversion funnels for maximum impact and ROI." },
      { number: "11", title: "Paid Campaigns", description: "Data-driven advertising campaigns across digital channels that deliver results." },
      { number: "12", title: "Performance Reporting", description: "Comprehensive analytics setup and regular reporting to track and improve performance." },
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
    title: "Zonex Inženjering",
    category: "Web Design, Visual Identity",
    image: "/images/zonex-featured.svg",
    to: "/portfolio/zonex",
  },
];

export default function Services() {
  usePageMeta({
    title: "Services — Brand, Web & Growth",
    description:
      "Brand strategy, custom web development and growth marketing. End-to-end services for brands that refuse to blend in.",
  });

  const contentRef = useRef<HTMLElement>(null);
  const contentInView = useInView(contentRef, { once: true, margin: "-10%" });

  return (
    <SubpageLayout>
      <SubpageHero
        label="What We Do"
        title="Our Services"
        subtitle="End-to-end solutions for brands that refuse to blend in."
        backgroundImage="https://images.unsplash.com/photo-1497366216548-37526070297c?w=1920&h=1080&fit=crop&q=80"
      />

      {/* Services Content */}
      <section ref={contentRef} className="py-24 md:py-40 bg-white">
        <div className="max-w-[1200px] mx-auto px-5 md:px-8 lg:px-16">
          {serviceCategories.map((category, catIndex) => (
            <motion.div
              key={category.name}
              className="py-16 md:py-24 border-t border-neutral-200 first:border-t-0 first:pt-0"
              initial={{ opacity: 0, y: 40 }}
              animate={contentInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: catIndex * 0.15, ease: easeOutExpo }}
            >
              <div className="grid md:grid-cols-[1fr_1.5fr] gap-12 md:gap-20">
                <div>
                  <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-[#050505]">
                    {category.name}
                  </h2>
                  <p className="text-neutral-500 mt-4 leading-relaxed">
                    {category.intro}
                  </p>
                  <div className="mt-8">
                    <Link
                      to={category.link}
                      className="inline-flex items-center text-sm font-medium text-[#050505] hover:text-neutral-600 transition-colors"
                    >
                      Learn more
                      <svg className="ml-2 w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </Link>
                  </div>
                </div>

                <div className="space-y-8">
                  {category.services.map((service, i) => (
                    <motion.div
                      key={service.number}
                      className="group"
                      initial={{ opacity: 0, y: 20 }}
                      animate={contentInView ? { opacity: 1, y: 0 } : {}}
                      transition={{ duration: 0.6, delay: catIndex * 0.15 + i * 0.1, ease: easeOutExpo }}
                    >
                      <div className="flex items-start gap-4">
                        <span className="text-sm text-neutral-400 mt-1 font-medium">
                          ({service.number})
                        </span>
                        <div>
                          <h3 className="text-xl font-medium text-[#050505] mb-2">
                            {service.title}
                          </h3>
                          <p className="text-neutral-500 leading-relaxed">
                            {service.description}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Featured Work */}
      <section className="py-24 md:py-32 px-6 md:px-16 bg-neutral-50">
        <div className="max-w-[1400px] mx-auto">
          <motion.h2
            className="font-serif text-[clamp(2rem,4vw,3.5rem)] text-[#050505] mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: easeOutExpo }}
          >
            Featured work
          </motion.h2>
          <div className="grid md:grid-cols-2 gap-6 md:gap-10">
            {featuredProjects.map((project, i) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-10%" }}
                transition={{ duration: 0.8, delay: i * 0.15, ease: easeOutExpo }}
              >
                <Link to={project.to} className="portfolio-card group block">
                  <div className="relative aspect-[4/3] rounded-lg overflow-hidden">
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
                          .map((_, j) => (
                            <span key={j} className="text-white text-xs uppercase tracking-[0.2em] font-medium">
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
                      ({String(i + 1).padStart(2, "0")})
                    </span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Statement */}
      <section className="py-32 md:py-40 px-6 md:px-16 bg-white border-t border-neutral-100 text-center">
        <WordFlipGSAP
          lines={["Every brand deserves", "a partner who understands", "strategy and execution."]}
        />
      </section>
    </SubpageLayout>
  );
}
