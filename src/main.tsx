import React, { lazy, Suspense } from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route, useLocation, Navigate } from "react-router-dom";
import { AnimatePresence, LazyMotion, MotionConfig, domAnimation, motion } from "framer-motion";
import App from "./App";
import ScrollToTop from "./components/ScrollToTop";
import ScrollProgress from "./components/ScrollProgress";
import SmoothScrollProvider from "./components/SmoothScrollProvider";
import CustomCursor from "./components/CustomCursor";
import PageTransition from "./components/PageTransition";
import SkipLink from "./components/SkipLink";
import RouteAnnouncer from "./components/RouteAnnouncer";
import NotFound from "./pages/NotFound";
import "./index.css";
import { I18nProvider } from "./i18n/I18nProvider";

const BookCall = lazy(() => import("./pages/BookCall"));
const Discover = lazy(() => import("./pages/Discover"));
const Design = lazy(() => import("./pages/Design"));
const Develop = lazy(() => import("./pages/Develop"));
const Grow = lazy(() => import("./pages/Grow"));
const BrandBuilding = lazy(() => import("./pages/BrandBuilding"));
const WebDevelopment = lazy(() => import("./pages/WebDevelopment"));
const GrowthStrategy = lazy(() => import("./pages/GrowthStrategy"));
const FAQ = lazy(() => import("./pages/FAQ"));
const Portfolio = lazy(() => import("./pages/Portfolio"));
const FlatBurger = lazy(() => import("./pages/FlatBurger"));
const Zonex = lazy(() => import("./pages/Zonex"));
const EmberCoffeeHouse = lazy(() => import("./pages/EmberCoffeeHouse"));
const StudioNorma = lazy(() => import("./pages/StudioNorma"));
const PulseCampaign = lazy(() => import("./pages/PulseCampaign"));
const Services = lazy(() => import("./pages/Services"));
const About = lazy(() => import("./pages/About"));
const Contact = lazy(() => import("./pages/Contact"));

function RouteFallback() {
  return <div className="min-h-screen bg-[#0a0a0a]" aria-hidden="true" />;
}

function RouteTransitions() {
  const location = useLocation();

  return (
    <AnimatePresence mode="sync" initial={false}>
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
      >
        <Suspense fallback={<RouteFallback />}>
          <Routes location={location}>
            <Route path="/" element={<App />} />
            <Route path="/book" element={<BookCall />} />
            <Route path="/discover" element={<Discover />} />
            <Route path="/design" element={<Design />} />
            <Route path="/develop" element={<Develop />} />
            <Route path="/grow" element={<Grow />} />
            <Route path="/services/brand" element={<BrandBuilding />} />
            <Route path="/services/web" element={<WebDevelopment />} />
            <Route path="/services/growth" element={<GrowthStrategy />} />
            <Route path="/faq" element={<FAQ />} />
            <Route path="/services" element={<Services />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/work" element={<Navigate to="/portfolio" replace />} />
            <Route path="/portfolio" element={<Portfolio />} />
            <Route path="/portfolio/flatburger" element={<FlatBurger />} />
            <Route path="/portfolio/zonex" element={<Zonex />} />
            <Route path="/portfolio/ember-coffee-house" element={<EmberCoffeeHouse />} />
            <Route path="/portfolio/studio-norma" element={<StudioNorma />} />
            <Route path="/portfolio/pulse-campaign" element={<PulseCampaign />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </motion.div>
    </AnimatePresence>
  );
}

const Tree = (
  <I18nProvider>
    <LazyMotion features={domAnimation}>
      <MotionConfig reducedMotion="user">
      <SmoothScrollProvider>
        <BrowserRouter>
          <SkipLink />
          <CustomCursor />
          <ScrollToTop />
          <ScrollProgress />
          <PageTransition />
          <RouteAnnouncer />
          <RouteTransitions />
        </BrowserRouter>
      </SmoothScrollProvider>
      </MotionConfig>
    </LazyMotion>
  </I18nProvider>
);

ReactDOM.createRoot(document.getElementById("root")!).render(
  import.meta.env.DEV ? <React.StrictMode>{Tree}</React.StrictMode> : Tree,
);
