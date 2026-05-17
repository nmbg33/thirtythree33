import { ReactNode } from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import CTASection from "./CTASection";

interface SubpageLayoutProps {
  children: ReactNode;
  showCTA?: boolean;
}

/**
 * Shared layout for all subpages
 * Includes Navbar, optional CTA section, and Footer
 */
export default function SubpageLayout({ children, showCTA = true }: SubpageLayoutProps) {
  return (
    <div className="min-h-screen overflow-x-hidden">
      <Navbar />
      {children}
      {showCTA && <CTASection />}
      <Footer />
    </div>
  );
}
