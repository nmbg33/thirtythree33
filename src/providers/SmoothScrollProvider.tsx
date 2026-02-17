import React, { createContext, useContext, useEffect, useRef, useState, useCallback } from 'react';
import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger);

interface SmoothScrollContextType {
  lenis: Lenis | null;
  isReady: boolean;
  isLocked: boolean;
  lockScroll: () => void;
  unlockScroll: () => void;
  scrollTo: (target: string | number | HTMLElement, options?: { offset?: number; duration?: number }) => void;
}

const SmoothScrollContext = createContext<SmoothScrollContextType>({
  lenis: null,
  isReady: false,
  isLocked: false,
  lockScroll: () => {},
  unlockScroll: () => {},
  scrollTo: () => {},
});

export const useSmoothScroll = () => useContext(SmoothScrollContext);

interface SmoothScrollProviderProps {
  children: React.ReactNode;
  initialLockDuration?: number; // Duration in seconds to lock scroll after page load
}

export const SmoothScrollProvider: React.FC<SmoothScrollProviderProps> = ({
  children,
  initialLockDuration = 0 // Set to 4 if you want the whatmattersagency.com behavior
}) => {
  const lenisRef = useRef<Lenis | null>(null);
  const [isReady, setIsReady] = useState(false);
  const [isLocked, setIsLocked] = useState(initialLockDuration > 0);

  // Check for reduced motion preference
  const prefersReducedMotion = typeof window !== 'undefined'
    ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
    : false;

  const lockScroll = useCallback(() => {
    if (lenisRef.current) {
      lenisRef.current.stop();
      setIsLocked(true);
    }
  }, []);

  const unlockScroll = useCallback(() => {
    if (lenisRef.current) {
      lenisRef.current.start();
      setIsLocked(false);
    }
  }, []);

  const scrollTo = useCallback((
    target: string | number | HTMLElement,
    options?: { offset?: number; duration?: number }
  ) => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, {
        offset: options?.offset ?? 0,
        duration: options?.duration ?? 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // Expo out
      });
    }
  }, []);

  useEffect(() => {
    // Skip smooth scroll if user prefers reduced motion
    if (prefersReducedMotion) {
      setIsReady(true);
      setIsLocked(false);
      return;
    }

    // Initialize Lenis with whatmattersagency.com-like settings
    const lenis = new Lenis({
      lerp: 0.1, // Smooth interpolation factor
      wheelMultiplier: 0.9, // Wheel scroll speed
      touchMultiplier: 2, // Touch scroll speed
      infinite: false,
      smoothWheel: true,
      syncTouch: false, // Native touch scrolling on mobile for better performance
      syncTouchLerp: 0.075,
    });

    lenisRef.current = lenis;

    // Integrate Lenis with GSAP ScrollTrigger
    lenis.on('scroll', ScrollTrigger.update);

    // Add Lenis to GSAP ticker for perfect sync
    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });

    // Disable GSAP's internal lag smoothing to prevent conflicts
    gsap.ticker.lagSmoothing(0);

    // Initial scroll lock if specified
    if (initialLockDuration > 0) {
      lenis.stop();
      gsap.delayedCall(initialLockDuration, () => {
        lenis.start();
        setIsLocked(false);
      });
    }

    setIsReady(true);

    // Cleanup
    return () => {
      gsap.ticker.remove(lenis.raf);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [initialLockDuration, prefersReducedMotion]);

  // Handle route changes - refresh ScrollTrigger
  useEffect(() => {
    if (isReady) {
      // Refresh ScrollTrigger on window resize
      const handleResize = () => {
        ScrollTrigger.refresh();
      };

      window.addEventListener('resize', handleResize);

      // Initial refresh
      ScrollTrigger.refresh();

      return () => {
        window.removeEventListener('resize', handleResize);
      };
    }
  }, [isReady]);

  return (
    <SmoothScrollContext.Provider
      value={{
        lenis: lenisRef.current,
        isReady,
        isLocked,
        lockScroll,
        unlockScroll,
        scrollTo,
      }}
    >
      {children}
    </SmoothScrollContext.Provider>
  );
};

export default SmoothScrollProvider;
