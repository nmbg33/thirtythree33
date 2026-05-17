import { useEffect, useRef, useState } from 'react';
import { gsap } from '../lib/gsap';

interface CustomCursorProps {
  color?: string;
  size?: number;
  hoverSize?: number;
}

function detectCapability() {
  if (typeof window === 'undefined') return { enabled: false };
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const coarse = window.matchMedia('(pointer: coarse)').matches;
  const touch =
    'ontouchstart' in window ||
    navigator.maxTouchPoints > 0 ||
    coarse;
  return { enabled: !reduced && !touch };
}

const CustomCursor: React.FC<CustomCursorProps> = ({
  color = '#FFE500',
  size = 14,
  hoverSize = 56,
}) => {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLSpanElement>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const { enabled: ok } = detectCapability();
    setEnabled(ok);
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const dot = dotRef.current;
    const ring = ringRef.current;
    const text = textRef.current;
    if (!dot || !ring) return;

    const xTo = gsap.quickTo(dot, 'x', { duration: 0.15, ease: 'power3.out' });
    const yTo = gsap.quickTo(dot, 'y', { duration: 0.15, ease: 'power3.out' });
    const xRingTo = gsap.quickTo(ring, 'x', { duration: 0.45, ease: 'power3.out' });
    const yRingTo = gsap.quickTo(ring, 'y', { duration: 0.45, ease: 'power3.out' });

    let visible = false;
    let hovering = false;
    let lastHoverEl: HTMLElement | null = null;

    const showCursor = () => {
      if (visible) return;
      visible = true;
      dot.style.opacity = '1';
      ring.style.opacity = '0.4';
    };

    const hideCursor = () => {
      visible = false;
      dot.style.opacity = '0';
      ring.style.opacity = '0';
    };

    const setHover = (on: boolean, label = '') => {
      if (on === hovering) return;
      hovering = on;
      gsap.to(dot, {
        width: on ? hoverSize : size,
        height: on ? hoverSize : size,
        duration: 0.3,
        ease: 'power2.out',
      });
      if (text) text.textContent = label;
      ring.style.opacity = on ? '0' : visible ? '0.4' : '0';
    };

    const onMove = (e: PointerEvent) => {
      xTo(e.clientX);
      yTo(e.clientY);
      xRingTo(e.clientX);
      yRingTo(e.clientY);
      if (!visible) showCursor();

      // Cheap hover lookup using elementFromPoint only when needed; instead use event target chain
      const t = e.target as HTMLElement | null;
      const interactive = t?.closest('[data-cursor]') as HTMLElement | null;
      if (interactive !== lastHoverEl) {
        lastHoverEl = interactive;
        if (interactive) {
          setHover(true, interactive.getAttribute('data-cursor-text') || '');
        } else {
          setHover(false);
        }
      }
    };

    const onLeave = () => hideCursor();

    document.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerleave', onLeave);
    document.addEventListener('pointerdown', () => {
      gsap.to(dot, { scale: 0.8, duration: 0.15, ease: 'power2.out' });
    });
    document.addEventListener('pointerup', () => {
      gsap.to(dot, { scale: 1, duration: 0.25, ease: 'power2.out' });
    });

    return () => {
      document.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerleave', onLeave);
    };
  }, [enabled, hoverSize, size]);

  if (!enabled) return null;

  return (
    <>
      <div
        ref={dotRef}
        className="fixed top-0 left-0 pointer-events-none z-[9999] rounded-full flex items-center justify-center"
        style={{
          width: size,
          height: size,
          backgroundColor: color,
          transform: 'translate3d(-50%, -50%, 0)',
          opacity: 0,
          transition: 'opacity 0.25s ease',
          willChange: 'transform',
        }}
      >
        <span
          ref={textRef}
          className="text-[10px] font-bold uppercase tracking-wider text-[#0a0a0a] whitespace-nowrap"
        />
      </div>
      <div
        ref={ringRef}
        className="fixed top-0 left-0 pointer-events-none z-[9998] rounded-full"
        style={{
          width: 40,
          height: 40,
          border: `1px solid ${color}66`,
          transform: 'translate3d(-50%, -50%, 0)',
          opacity: 0,
          transition: 'opacity 0.25s ease',
          willChange: 'transform',
        }}
      />
      <style>{`
        @media (hover: hover) and (pointer: fine) {
          html, body { cursor: none; }
          a, button, [role="button"], input, textarea, select, [tabindex]:not([tabindex="-1"]), [data-cursor] {
            cursor: none !important;
          }
        }
      `}</style>
    </>
  );
};

export default CustomCursor;
