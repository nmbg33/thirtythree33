import { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import SubpageLayout from "../components/SubpageLayout";
import SubpageHero from "../components/SubpageHero";
import { useI18n } from "../i18n/I18nProvider";
import { usePageMeta } from "../hooks/usePageMeta";

const easeOutExpo = [0.22, 1, 0.36, 1] as const;

export default function Contact() {
  usePageMeta({
    title: "Contact — Let's build something",
    description:
      "Start a project with thirtythree. Tell us about your brand, timeline and goals — we'll get back within one business day.",
  });

  const { t } = useI18n();
  const formRef = useRef<HTMLElement>(null);
  const formInView = useInView(formRef, { once: true, margin: "-10%" });

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    projectType: "Brand Strategy",
    message: "",
    budget: "€5,000 – €10,000",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1500));

    setIsSubmitting(false);
    setIsSubmitted(true);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <SubpageLayout showCTA={false}>
      <SubpageHero
        label="Contact"
        title="Let's Talk"
        subtitle="Ready to invest in what matters? Get in touch and let's build something extraordinary."
        backgroundImage="https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=1920&h=1080&fit=crop&q=80"
      />

      {/* Contact Form Section */}
      <section ref={formRef} className="py-24 md:py-40 bg-white">
        <div className="max-w-[1200px] mx-auto px-5 md:px-8 lg:px-16">
          <div className="grid md:grid-cols-[1.5fr_1fr] gap-16 md:gap-24">
            {/* Left: Contact form */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={formInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, ease: easeOutExpo }}
            >
              {isSubmitted ? (
                <div className="py-16 text-center">
                  <div className="w-16 h-16 bg-[#FFE500] rounded-full flex items-center justify-center mx-auto mb-6">
                    <svg className="w-8 h-8 text-[#050505]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h3 className="text-2xl font-bold text-[#050505] mb-4">Message Sent!</h3>
                  <p className="text-neutral-500 max-w-md mx-auto">
                    Thank you for reaching out. We'll get back to you within 24 hours.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-8">
                  <div>
                    <label className="text-xs uppercase tracking-[0.15em] text-neutral-500 mb-3 block">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full bg-transparent border-b border-neutral-300 focus:border-black pb-3 text-lg outline-none transition-colors duration-300"
                      placeholder="John Doe"
                    />
                  </div>

                  <div>
                    <label className="text-xs uppercase tracking-[0.15em] text-neutral-500 mb-3 block">
                      Email *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full bg-transparent border-b border-neutral-300 focus:border-black pb-3 text-lg outline-none transition-colors duration-300"
                      placeholder="john@company.com"
                    />
                  </div>

                  <div>
                    <label className="text-xs uppercase tracking-[0.15em] text-neutral-500 mb-3 block">
                      Company
                    </label>
                    <input
                      type="text"
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      className="w-full bg-transparent border-b border-neutral-300 focus:border-black pb-3 text-lg outline-none transition-colors duration-300"
                      placeholder="Company name (optional)"
                    />
                  </div>

                  <div>
                    <label className="text-xs uppercase tracking-[0.15em] text-neutral-500 mb-3 block">
                      Project Type *
                    </label>
                    <select
                      name="projectType"
                      value={formData.projectType}
                      onChange={handleChange}
                      required
                      className="w-full bg-transparent border-b border-neutral-300 focus:border-black pb-3 text-lg outline-none transition-colors duration-300 appearance-none cursor-pointer"
                    >
                      <option>Brand Strategy</option>
                      <option>Web Development</option>
                      <option>Growth & Marketing</option>
                      <option>Full Package</option>
                      <option>Other</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-xs uppercase tracking-[0.15em] text-neutral-500 mb-3 block">
                      Tell us about your project *
                    </label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      className="w-full bg-transparent border-b border-neutral-300 focus:border-black pb-3 text-lg outline-none transition-colors duration-300 resize-none min-h-[120px]"
                      placeholder="Describe your vision..."
                    />
                  </div>

                  <div>
                    <label className="text-xs uppercase tracking-[0.15em] text-neutral-500 mb-3 block">
                      Budget Range
                    </label>
                    <select
                      name="budget"
                      value={formData.budget}
                      onChange={handleChange}
                      className="w-full bg-transparent border-b border-neutral-300 focus:border-black pb-3 text-lg outline-none transition-colors duration-300 appearance-none cursor-pointer"
                    >
                      <option>€1,000 – €5,000</option>
                      <option>€5,000 – €10,000</option>
                      <option>€10,000 – €25,000</option>
                      <option>€25,000+</option>
                    </select>
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="bg-[#FFE500] text-[#050505] rounded-full px-12 py-4 text-sm font-semibold uppercase tracking-[0.1em] hover:bg-[#e6cf00] transition-colors duration-300 mt-4 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? "Sending..." : "Send Message"}
                  </button>
                </form>
              )}
            </motion.div>

            {/* Right: Contact info */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={formInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.15, ease: easeOutExpo }}
              className="space-y-12"
            >
              <div>
                <p className="text-xs uppercase tracking-[0.15em] text-neutral-500 mb-3">
                  Email
                </p>
                <a
                  href="mailto:thirtythree.office@gmail.com"
                  className="text-lg text-[#050505] hover:underline underline-offset-4"
                >
                  thirtythree.office@gmail.com
                </a>
              </div>

              <div>
                <p className="text-xs uppercase tracking-[0.15em] text-neutral-500 mb-3">
                  Social
                </p>
                <div className="space-y-2">
                  <a
                    href="https://instagram.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block text-lg text-[#050505] hover:underline underline-offset-4"
                  >
                    Instagram
                  </a>
                  <a
                    href="https://linkedin.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block text-lg text-[#050505] hover:underline underline-offset-4"
                  >
                    LinkedIn
                  </a>
                </div>
              </div>

              <div>
                <p className="text-xs uppercase tracking-[0.15em] text-neutral-500 mb-3">
                  Location
                </p>
                <p className="text-lg text-[#050505]">Belgrade, Serbia</p>
              </div>

              <div>
                <p className="text-xs uppercase tracking-[0.15em] text-neutral-500 mb-3">
                  Prefer a call?
                </p>
                <a
                  href="/book"
                  className="inline-flex items-center text-lg text-[#050505] hover:underline underline-offset-4"
                >
                  Book a meeting
                  <svg className="ml-2 w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </SubpageLayout>
  );
}
