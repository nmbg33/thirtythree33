import React, { useEffect, useRef, useMemo, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

type AnimationType = 'fadeUp' | 'flip' | 'reveal' | 'chars' | 'words' | 'lines';
type SplitType = 'chars' | 'words' | 'lines';

interface SplitTextProps {
  children: string;
  className?: string;
  as?: keyof JSX.IntrinsicElements;
  animation?: AnimationType;
  splitType?: SplitType;
  stagger?: number;
  duration?: number;
  delay?: number;
  scrub?: boolean | number;
  trigger?: 'scroll' | 'load' | 'manual';
  start?: string;
  end?: string;
  once?: boolean;
  onComplete?: () => void;
}

const SplitText: React.FC<SplitTextProps> = ({
  children,
  className = '',
  as: Component = 'div',
  animation = 'fadeUp',
  splitType = 'words',
  stagger = 0.05,
  duration = 0.8,
  delay = 0,
  scrub = false,
  trigger = 'scroll',
  start = 'top 85%',
  end = 'top 20%',
  once = true,
  onComplete,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isReady, setIsReady] = useState(false);

  // Check for reduced motion preference
  const prefersReducedMotion = typeof window !== 'undefined'
    ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
    : false;

  // Split text into parts
  const parts = useMemo(() => {
    if (splitType === 'chars') {
      return children.split('').map((char, i) => ({
        text: char === ' ' ? '\u00A0' : char,
        key: `char-${i}`,
        isSpace: char === ' ',
      }));
    }

    if (splitType === 'words') {
      return children.split(' ').map((word, i) => ({
        text: word,
        key: `word-${i}`,
        isSpace: false,
      }));
    }

    // Lines - split by newlines or treat as single line
    return children.split('\n').map((line, i) => ({
      text: line,
      key: `line-${i}`,
      isSpace: false,
    }));
  }, [children, splitType]);

  // Animation configurations
  const getAnimationConfig = (animation: AnimationType) => {
    const configs: Record<AnimationType, gsap.TweenVars> = {
      fadeUp: {
        y: 40,
        opacity: 0,
        rotationX: -20,
      },
      flip: {
        y: '100%',
        opacity: 0,
        rotationX: -90,
      },
      reveal: {
        y: '100%',
        opacity: 0,
      },
      chars: {
        y: 20,
        opacity: 0,
        scale: 0.8,
      },
      words: {
        y: 30,
        opacity: 0,
      },
      lines: {
        y: 50,
        opacity: 0,
      },
    };

    return configs[animation];
  };

  // Set up animations
  useEffect(() => {
    if (!containerRef.current || prefersReducedMotion) {
      setIsReady(true);
      return;
    }

    const ctx = gsap.context(() => {
      const elements = containerRef.current?.querySelectorAll('.split-part');
      if (!elements || elements.length === 0) return;

      const initialState = getAnimationConfig(animation);

      // Set initial state
      gsap.set(elements, initialState);

      // Animate based on trigger type
      if (trigger === 'scroll') {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: containerRef.current,
            start,
            end: scrub ? end : undefined,
            scrub: scrub,
            once: once && !scrub,
            onEnter: () => setIsReady(true),
          },
        });

        tl.to(elements, {
          y: 0,
          opacity: 1,
          rotationX: 0,
          scale: 1,
          duration: scrub ? 1 : duration,
          stagger: scrub ? 0.1 : stagger,
          ease: 'power3.out',
          delay: scrub ? 0 : delay,
          onComplete: () => {
            if (onComplete) onComplete();
          },
        });
      } else if (trigger === 'load') {
        gsap.to(elements, {
          y: 0,
          opacity: 1,
          rotationX: 0,
          scale: 1,
          duration,
          stagger,
          ease: 'power3.out',
          delay,
          onStart: () => setIsReady(true),
          onComplete: () => {
            if (onComplete) onComplete();
          },
        });
      }
    }, containerRef);

    return () => ctx.revert();
  }, [animation, delay, duration, end, once, onComplete, prefersReducedMotion, scrub, stagger, start, trigger]);

  // Render with reduced motion
  if (prefersReducedMotion) {
    return React.createElement(
      Component,
      { className, ref: containerRef },
      children
    );
  }

  return React.createElement(
    Component,
    {
      ref: containerRef,
      className: `split-text ${className}`,
      style: { perspective: animation === 'flip' ? '1000px' : undefined },
    },
    parts.map(({ text, key, isSpace }, index) => (
      <span
        key={key}
        className={`split-part inline-block ${splitType === 'words' ? 'mr-[0.25em]' : ''}`}
        style={{
          display: 'inline-block',
          willChange: 'transform, opacity',
          transformStyle: animation === 'flip' ? 'preserve-3d' : undefined,
        }}
      >
        {splitType === 'words' && animation === 'reveal' ? (
          <span className="inline-block overflow-hidden">
            <span className="split-inner inline-block">{text}</span>
          </span>
        ) : (
          text
        )}
      </span>
    ))
  );
};

// Wrapper component for headline animations
export const SplitHeadline: React.FC<{
  children: string;
  className?: string;
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
  delay?: number;
}> = ({ children, className = '', as = 'h2', delay = 0 }) => (
  <SplitText
    as={as}
    className={className}
    animation="fadeUp"
    splitType="words"
    stagger={0.08}
    duration={0.8}
    delay={delay}
    trigger="scroll"
    start="top 85%"
  >
    {children}
  </SplitText>
);

// Wrapper component for paragraph animations
export const SplitParagraph: React.FC<{
  children: string;
  className?: string;
  delay?: number;
}> = ({ children, className = '', delay = 0 }) => (
  <SplitText
    as="p"
    className={className}
    animation="fadeUp"
    splitType="words"
    stagger={0.03}
    duration={0.6}
    delay={delay}
    trigger="scroll"
    start="top 90%"
  >
    {children}
  </SplitText>
);

// Wrapper for hero text with flip effect
export const HeroText: React.FC<{
  children: string;
  className?: string;
  delay?: number;
}> = ({ children, className = '', delay = 0 }) => (
  <SplitText
    as="h1"
    className={className}
    animation="flip"
    splitType="chars"
    stagger={0.03}
    duration={1}
    delay={delay}
    trigger="load"
  >
    {children}
  </SplitText>
);

// Scrub-linked text for scroll effects
export const ScrubText: React.FC<{
  children: string;
  className?: string;
}> = ({ children, className = '' }) => (
  <SplitText
    as="div"
    className={className}
    animation="reveal"
    splitType="words"
    scrub={0.8}
    trigger="scroll"
    start="top 80%"
    end="top 30%"
    once={false}
  >
    {children}
  </SplitText>
);

export default SplitText;
