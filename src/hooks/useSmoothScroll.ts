import { useContext, createContext } from 'react';
import Lenis from 'lenis';

// Re-export the hook from the provider for convenience
export { useSmoothScroll } from '../providers/SmoothScrollProvider';

// Custom hook for scroll-based animations
export const useScrollProgress = () => {
  const getScrollProgress = (): number => {
    if (typeof window === 'undefined') return 0;
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    return docHeight > 0 ? scrollTop / docHeight : 0;
  };

  return { getScrollProgress };
};

// Hook to check if reduced motion is preferred
export const useReducedMotion = (): boolean => {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
};

// Hook to check if device is touch-enabled
export const useIsTouchDevice = (): boolean => {
  if (typeof window === 'undefined') return false;
  return 'ontouchstart' in window || navigator.maxTouchPoints > 0;
};
