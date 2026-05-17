import { useEffect, useRef, useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { useI18n } from "../i18n/I18nProvider";

function CharCascadeText({ text }: { text: string }) {
  const chars = useMemo(
    () =>
      text.split("").map((c, i) => ({
        char: c === " " ? "\u00A0" : c,
        index: i,
      })),
    [text]
  );

  return (
    <span className="inline-flex overflow-hidden">
      {chars.map(({ char, index }) => (
        <span
          key={index}
          className="inline-block transition-transform duration-500 group-hover:-translate-y-[1.3em] group-hover:will-change-transform"
          style={{
            transitionTimingFunction: "cubic-bezier(0.625, 0.05, 0, 1)",
            transitionDelay: `${index * 0.02}s`,
            textShadow: "0 1.3em currentColor",
          }}
        >
          {char}
        </span>
      ))}
    </span>
  );
}

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const scrollRaf = useRef<number | null>(null);
  const lastScrolled = useRef(false);
  const { lang, setLang, t } = useI18n();

  useEffect(() => {
    const handleScroll = () => {
      if (scrollRaf.current !== null) return;
      scrollRaf.current = window.requestAnimationFrame(() => {
        scrollRaf.current = null;
        const nextScrolled = window.scrollY > 100;
        if (lastScrolled.current !== nextScrolled) {
          lastScrolled.current = nextScrolled;
          setIsScrolled(nextScrolled);
        }
      });
    };
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (scrollRaf.current !== null) {
        window.cancelAnimationFrame(scrollRaf.current);
      }
    };
  }, []);

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileMenuOpen]);

  const navItems: Array<{ label: string; id?: string; to?: string }> = [
    { label: t("nav.services").toUpperCase(), to: "/services" },
    { label: t("nav.work").toUpperCase(), to: "/portfolio" },
    { label: t("nav.about").toUpperCase(), to: "/about" },
  ];

  return (
    <>
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
        aria-label="Primary"
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? "bg-white/95 supports-[backdrop-filter]:bg-white/80 supports-[backdrop-filter]:backdrop-blur-sm"
            : "bg-transparent"
        }`}
      >
        <div className={`transition-all duration-300 ${isScrolled ? "py-3 md:py-4" : "py-5 md:py-6"}`}>
          <div className="max-w-[1400px] mx-auto px-5 md:px-8 lg:px-16">
            <div className="flex items-center justify-between">
              <Link
                to="/"
                className={`text-xl md:text-2xl font-bold tracking-tight transition-colors duration-500 ${
                  isScrolled ? "text-[#050505]" : "text-white"
                }`}
              >
                thirtythree
              </Link>

              <div className="hidden md:flex items-center gap-2">
                {navItems.map((item) => (
                  <Link
                    key={item.to}
                    to={item.to!}
                    className={`group nav-pill ${isScrolled ? "nav-pill-dark" : "nav-pill-light"}`}
                  >
                    <CharCascadeText text={item.label} />
                  </Link>
                ))}

                <div
                  className={`flex items-center gap-1 text-sm font-medium tracking-wide ml-2 ${
                    isScrolled ? "text-[#050505]" : "text-white"
                  }`}
                  role="group"
                  aria-label="Language selection"
                >
                  <button
                    type="button"
                    onClick={() => setLang("en")}
                    className={`transition-opacity duration-300 ${
                      lang === "en" ? "opacity-100" : "opacity-40 hover:opacity-70"
                    }`}
                    aria-pressed={lang === "en"}
                    aria-label="English"
                  >
                    EN
                  </button>
                  <span className="opacity-30" aria-hidden="true">/</span>
                  <button
                    type="button"
                    onClick={() => setLang("sr")}
                    className={`transition-opacity duration-300 ${
                      lang === "sr" ? "opacity-100" : "opacity-40 hover:opacity-70"
                    }`}
                    aria-pressed={lang === "sr"}
                    aria-label="Srpski"
                  >
                    SR
                  </button>
                </div>

                <Link
                  to="/contact"
                  className="group nav-pill nav-pill-yellow ml-2"
                >
                  <CharCascadeText text={t("nav.contact").toUpperCase()} />
                </Link>
              </div>

              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="md:hidden flex flex-col gap-1.5 p-2"
                aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
                aria-expanded={isMobileMenuOpen}
                aria-controls="mobile-menu"
              >
                <motion.span
                  animate={isMobileMenuOpen ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
                  transition={{ duration: 0.25 }}
                  className={`w-6 h-0.5 rounded-full transition-colors duration-300 ${
                    isScrolled || isMobileMenuOpen ? "bg-[#050505]" : "bg-white"
                  }`}
                />
                <motion.span
                  animate={isMobileMenuOpen ? { opacity: 0 } : { opacity: 1 }}
                  transition={{ duration: 0.15 }}
                  className={`w-6 h-0.5 rounded-full transition-colors duration-300 ${
                    isScrolled || isMobileMenuOpen ? "bg-[#050505]" : "bg-white"
                  }`}
                />
                <motion.span
                  animate={isMobileMenuOpen ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }}
                  transition={{ duration: 0.25 }}
                  className={`w-6 h-0.5 rounded-full transition-colors duration-300 ${
                    isScrolled || isMobileMenuOpen ? "bg-[#050505]" : "bg-white"
                  }`}
                />
              </button>
            </div>
          </div>
        </div>
      </motion.nav>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 md:hidden bg-white"
          >
            <div className="flex flex-col h-full pt-24 px-6">
              <div className="flex flex-col gap-1">
                {navItems.map((item, index) => (
                  <motion.div
                    key={item.to}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <Link
                      to={item.to!}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="block py-4 text-4xl font-semibold text-[#050505] uppercase tracking-tight border-b border-black/5"
                    >
                      {item.label}
                    </Link>
                  </motion.div>
                ))}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: navItems.length * 0.08, ease: [0.22, 1, 0.36, 1] }}
                >
                  <Link
                    to="/contact"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="block py-4 text-4xl font-semibold text-[#050505] uppercase tracking-tight border-b border-black/5"
                  >
                    {t("nav.contact").toUpperCase()}
                  </Link>
                </motion.div>
              </div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.35 }}
                className="flex items-center gap-4 py-6"
              >
                <button
                  onClick={() => setLang("en")}
                  className={`text-lg font-medium transition-opacity duration-300 ${
                    lang === "en" ? "opacity-100 text-[#050505]" : "opacity-40 text-[#050505]"
                  }`}
                >
                  English
                </button>
                <span className="text-[#050505]/30">|</span>
                <button
                  onClick={() => setLang("sr")}
                  className={`text-lg font-medium transition-opacity duration-300 ${
                    lang === "sr" ? "opacity-100 text-[#050505]" : "opacity-40 text-[#050505]"
                  }`}
                >
                  Srpski
                </button>
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="mt-auto mb-8"
              >
                <Link
                  to="/contact"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center justify-center w-full py-4 bg-[#FFE500] text-[#050505] font-semibold text-base uppercase tracking-wide rounded-full"
                >
                  {t("hero.cta.primary")}
                </Link>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
