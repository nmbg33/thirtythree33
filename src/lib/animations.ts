import type { Variants } from "framer-motion";

/**
 * Shared animation utilities for consistent, performant animations
 * Using cubic-bezier(0.16, 1, 0.3, 1) - "ease-out-expo" for smooth deceleration
 */

// Easing functions typed as tuples for framer-motion
export const easeOutExpo = [0.16, 1, 0.3, 1] as const;
export const easeInOutExpo = [0.87, 0, 0.13, 1] as const;

// Base transition settings
export const defaultTransition = {
  duration: 0.7,
  ease: easeOutExpo,
};

export const fastTransition = {
  duration: 0.4,
  ease: easeOutExpo,
};

// Stagger container - wraps children with staggered animations
export const staggerContainer: Variants = {
  initial: {},
  animate: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

// Fade up animation for children
export const fadeUpChild: Variants = {
  initial: { opacity: 0, y: 30 },
  animate: {
    opacity: 1,
    y: 0,
    transition: defaultTransition,
  },
};

// Fade in animation
export const fadeIn: Variants = {
  initial: { opacity: 0 },
  animate: {
    opacity: 1,
    transition: defaultTransition,
  },
};

// Slide up from bottom
export const slideUp: Variants = {
  initial: { y: "100%", opacity: 0 },
  animate: {
    y: 0,
    opacity: 1,
    transition: { duration: 1, ease: easeOutExpo },
  },
};

// Fade up with custom delay
export const fadeUpWithDelay = (delay: number): Variants => ({
  initial: { opacity: 0, y: 40 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { ...defaultTransition, delay },
  },
});

// For whileInView usage (not variants)
export const inViewFadeUp = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-15%" },
  transition: defaultTransition,
};

// Hidden/Show variants (commonly used pattern)
export const hiddenShow: Variants = {
  hidden: { opacity: 0, y: 30 },
  show: {
    opacity: 1,
    y: 0,
    transition: defaultTransition,
  },
};

// Visible variants (another common pattern)
export const hiddenVisible: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: defaultTransition,
  },
};
