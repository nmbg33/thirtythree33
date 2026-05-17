import { Link } from "react-router-dom";
import { useI18n } from "../i18n/I18nProvider";
import SmartImage from "./SmartImage";
import LiveTime from "./LiveTime";

export default function Footer() {
  const { t } = useI18n();

  return (
    <footer className="py-16 md:py-20 bg-[#FFE500]" aria-labelledby="footer-heading">
      <h2 id="footer-heading" className="sr-only">
        Site footer
      </h2>
      <div className="max-w-[1400px] mx-auto px-5 md:px-8 lg:px-16">
        <div className="grid md:grid-cols-3 gap-12 md:gap-8 mb-16">
          {/* Logo */}
          <div>
            <Link to="/" className="text-[clamp(3rem,8vw,5rem)] font-bold tracking-tight text-[#050505] block mb-4 leading-none">
              thirtythree
            </Link>
            <p className="text-[#050505]/60 max-w-[280px] text-sm leading-relaxed">
              {t("footer.tagline")}
            </p>
          </div>

          {/* Navigation */}
          <div>
            <nav className="flex flex-col gap-3">
              <Link to="/" className="footer-link text-xl md:text-2xl font-bold text-[#050505] uppercase tracking-tight">
                HOME
              </Link>
              <Link to="/portfolio" className="footer-link text-xl md:text-2xl font-bold text-[#050505] uppercase tracking-tight">
                WORK
              </Link>
              <Link to="/about" className="footer-link text-xl md:text-2xl font-bold text-[#050505] uppercase tracking-tight">
                ABOUT
              </Link>
              <Link to="/services" className="footer-link text-xl md:text-2xl font-bold text-[#050505] uppercase tracking-tight">
                SERVICES
              </Link>
              <Link to="/contact" className="footer-link text-xl md:text-2xl font-bold text-[#050505] uppercase tracking-tight">
                CONTACT
              </Link>
            </nav>
          </div>

          {/* Social + Contact */}
          <div>
            <nav className="flex flex-col gap-3">
              <a
                href="https://instagram.com/thirtythree.agency"
                target="_blank"
                rel="noopener noreferrer"
                className="footer-link text-lg font-bold text-[#050505]"
                aria-label="Follow thirtythree on Instagram"
              >
                INSTAGRAM
              </a>
              <a
                href="https://www.linkedin.com/company/thirtythree-agency"
                target="_blank"
                rel="noopener noreferrer"
                className="footer-link text-lg font-bold text-[#050505]"
                aria-label="Follow thirtythree on LinkedIn"
              >
                LINKEDIN
              </a>
              <a
                href="mailto:thirtythree.office@gmail.com"
                className="footer-link text-sm text-[#050505]/70 mt-4 underline"
              >
                thirtythree.office@gmail.com
              </a>
              <p className="text-[#050505]/60 text-xs mt-2">Belgrade, Serbia</p>
              <div className="mt-2">
                <LiveTime />
              </div>
            </nav>
          </div>
        </div>

        {/* Bottom bar with photo */}
        <div className="pt-8 border-t border-[#050505]/10 flex flex-col md:flex-row justify-between items-end gap-6">
          {/* Photo */}
          <div className="w-[140px] md:w-[160px] h-[100px] md:h-[120px] rounded-lg overflow-hidden order-2 md:order-1">
            <SmartImage
              slug="dsc-2684"
              alt=""
              sizes="(min-width: 768px) 160px, 140px"
              className="w-full h-full"
            />
          </div>

          {/* Links */}
          <div className="flex gap-8 text-xs text-[#050505]/60 order-1 md:order-2">
            <a href="#" className="hover:text-[#050505] transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-[#050505] transition-colors">Terms</a>
          </div>

          {/* Copyright */}
          <p className="text-[#050505]/50 text-xs order-3">
            &copy; {new Date().getFullYear()} thirtythree
          </p>
        </div>
      </div>
    </footer>
  );
}
