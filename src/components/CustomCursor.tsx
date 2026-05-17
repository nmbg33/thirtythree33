import React, { useEffect, useRef, useState, useCallback } from 'react';
import { gsap } from 'gsap';

interface CustomCursorProps {
  color?: string;
  size?: number;
  hoverSize?: number;
}

const CustomCursor: React.FC<CustomCursorProps> = ({
  color = '#FFE500',
  size = 20,
  hoverSize = 60,
}) => {
  const cursorRef = useRef<HTMLDivElement>(null);
  const cursorRingRef = useRef<HTMLDivElement>(null);
  const cursorTextRef = useRef<HTMLDivElement>(null);
  const [isHovering, setIsHovering] = useState(false);
  const [cursorText, setCursorText] = useState('');
  const [isVisible, setIsVisible] = useState(false);
  const [isTouchDevice, setIsTouchDevice] = useState(false);

  // Quick position setters for smooth cursor movement
  const xTo = useRef<gsap.QuickToFunc | null>(null);
  const yTo = useRef<gsap.QuickToFunc | null>(null);
  const xRingTo = useRef<gsap.QuickToFunc | null>(null);
  const yRingTo = useRef<gsap.QuickToFunc | null>(null);

  // Check if device is touch-enabled
  useEffect(() => {
    const checkTouch = () => {
      setIsTouchDevice(
        'ontouchstart' in window ||
        navigator.maxTouchPoints > 0 ||
        window.matchMedia('(hover: none)').matches
      );
    };

    checkTouch();
    window.addEventListener('resize', checkTouch);
    return () => window.removeEventListener('resize', checkTouch);
  }, []);

  // Initialize GSAP quickTo functions
  useEffect(() => {
    if (isTouchDevice || !cursorRef.current || !cursorRingRef.current) return;

    xTo.current = gsap.quickTo(cursorRef.current, 'x', { duration: 0.15, ease: 'power3.out' });
    yTo.current = gsap.quickTo(cursorRef.current, 'y', { duration: 0.15, ease: 'power3.out' });
    xRingTo.current = gsap.quickTo(cursorRingRef.current, 'x', { duration: 0.4, ease: 'power3.out' });
    yRingTo.current = gsap.quickTo(cursorRingRef.current, 'y', { duration: 0.4, ease: 'power3.out' });
  }, [isTouchDevice]);

  // Mouse move handler
  const handleMouseMove = useCallback((e: MouseEvent) => {
    if (!xTo.current || !yTo.current || !xRingTo.current || !yRingTo.current) return;

    xTo.current(e.clientX);
    yTo.current(e.clientY);
    xRingTo.current(e.clientX);
    yRingTo.current(e.clientY);

    if (!isVisible) setIsVisible(true);
  }, [isVisible]);

  // Mouse enter/leave handlers
  const handleMouseEnter = useCallback(() => {
    setIsVisible(true);
  }, []);

  const handleMouseLeave = useCallback(() => {
    setIsVisible(false);
  }, []);

  // Interactive element hover handlers
  const handleInteractiveHover = useCallback((e: MouseEvent) => {
    const target = e.target as HTMLElement;
    const interactiveEl = target.closest('[data-cursor]');

    if (interactiveEl) {
      setIsHovering(true);
      const text = interactiveEl.getAttribute('data-cursor-text') || '';
      setCursorText(text);

      // Magnetic effect
      if (interactiveEl.hasAttribute('data-cursor-magnetic')) {
        const rect = interactiveEl.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        const distX = (e.clientX - centerX) * 0.3;
        const distY = (e.clientY - centerY) * 0.3;

        gsap.to(interactiveEl, {
          x: distX,
          y: distY,
          duration: 0.3,
          ease: 'power2.out',
        });
      }
    } else {
      setIsHovering(false);
      setCursorText('');
    }
  }, []);

  // Reset magnetic elements on mouse leave
  const handleInteractiveLeave = useCallback((e: MouseEvent) => {
    const target = e.target as HTMLElement;
    const interactiveEl = target.closest('[data-cursor-magnetic]');

    if (interactiveEl) {
      gsap.to(interactiveEl, {
        x: 0,
        y: 0,
        duration: 0.5,
        ease: 'elastic.out(1, 0.3)',
      });
    }
  }, []);

  // Set up event listeners
  useEffect(() => {
    if (isTouchDevice) return;

    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseenter', handleMouseEnter);
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseover', handleInteractiveHover);
    document.addEventListener('mouseout', handleInteractiveLeave);

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseenter', handleMouseEnter);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseover', handleInteractiveHover);
      document.removeEventListener('mouseout', handleInteractiveLeave);
    };
  }, [isTouchDevice, handleMouseMove, handleMouseEnter, handleMouseLeave, handleInteractiveHover, handleInteractiveLeave]);

  // Animate cursor size on hover
  useEffect(() => {
    if (isTouchDevice || !cursorRef.current) return;

    gsap.to(cursorRef.current, {
      width: isHovering ? hoverSize : size,
      height: isHovering ? hoverSize : size,
      duration: 0.3,
      ease: 'power2.out',
    });
  }, [isHovering, size, hoverSize, isTouchDevice]);

  // Don't render on touch devices or if user prefers reduced motion
  if (isTouchDevice || typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return null;
  }

  return (
    <>
      {/* Main cursor dot */}
      <div
        ref={cursorRef}
        className="fixed top-0 left-0 pointer-events-none z-[9999] rounded-full mix-blend-difference"
        style={{
          width: size,
          height: size,
          backgroundColor: color,
          transform: 'translate(-50%, -50%)',
          opacity: isVisible ? 1 : 0,
          transition: 'opacity 0.3s ease, width 0.3s ease, height 0.3s ease',
        }}
      >
        {/* Cursor text (marquee effect) */}
        {cursorText && (
          <div
            ref={cursorTextRef}
            className="absolute inset-0 flex items-center justify-center overflow-hidden"
          >
            <span
              className="text-[10px] font-bold uppercase tracking-wider whitespace-nowrap"
              style={{ color: '#0a0a0a' }}
            >
              {cursorText}
            </span>
          </div>
        )}
      </div>

      {/* Cursor ring (follows with delay) */}
      <div
        ref={cursorRingRef}
        className="fixed top-0 left-0 pointer-events-none z-[9998] rounded-full border border-[#FFE500]/30"
        style={{
          width: 40,
          height: 40,
          transform: 'translate(-50%, -50%)',
          opacity: isVisible && !isHovering ? 0.5 : 0,
          transition: 'opacity 0.3s ease',
        }}
      />

      {/* Global styles to hide default cursor on interactive elements */}
      <style>{`
        [data-cursor] {
          cursor: none !important;
        }

        @media (hover: hover) {
          body {
            cursor: none;
          }

          a, button, [role="button"], input, textarea, select, [tabindex]:not([tabindex="-1"]) {
            cursor: none !important;
          }
        }
      `}</style>
    </>
  );
};

export default CustomCursor;
