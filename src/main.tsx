import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route, useLocation, Navigate } from "react-router-dom";
import { AnimatePresence, LazyMotion, domAnimation, motion } from "framer-motion";
import App from "./App";
import BookCall from "./pages/BookCall";
import Discover from "./pages/Discover";
import Design from "./pages/Design";
import Develop from "./pages/Develop";
import Grow from "./pages/Grow";
import BrandBuilding from "./pages/BrandBuilding";
import WebDevelopment from "./pages/WebDevelopment";
import GrowthStrategy from "./pages/GrowthStrategy";
import FAQ from "./pages/FAQ";
import Portfolio from "./pages/Portfolio";
import FlatBurger from "./pages/FlatBurger";
import Zonex from "./pages/Zonex";
import EmberCoffeeHouse from "./pages/EmberCoffeeHouse";
import StudioNorma from "./pages/StudioNorma";
import PulseCampaign from "./pages/PulseCampaign";
import Services from "./pages/Services";
import About from "./pages/About";
import Contact from "./pages/Contact";
import ScrollToTop from "./components/ScrollToTop";
import SmoothScrollProvider from "./components/SmoothScrollProvider";
import CustomCursor from "./components/CustomCursor";
import "./index.css";
import { I18nProvider } from "./i18n/I18nProvider";

function RouteTransitions() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      >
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
        </Routes>
      </motion.div>
    </AnimatePresence>
  );
}

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <I18nProvider>
      <LazyMotion features={domAnimation}>
        <SmoothScrollProvider>
          <BrowserRouter>
            <CustomCursor />
            <ScrollToTop />
            <RouteTransitions />
          </BrowserRouter>
        </SmoothScrollProvider>
      </LazyMotion>
    </I18nProvider>
  </React.StrictMode>,
);
