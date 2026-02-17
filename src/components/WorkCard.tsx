import React, { useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// Color palette from whatmattersagency.com
const CARD_COLORS = [
  '#FFA23C', // orange
  '#ECC8EB', // pink
  '#69B16A', // green
  '#5A92E7', // blue
  '#FEF073', // yellow
];

interface WorkCardProps {
  title: string;
  category: string;
  image: string;
  href: string;
  index?: number;
  colorIndex?: number;
}

const WorkCard: React.FC<WorkCardProps> = ({
  title,
  category,
  image,
  href,
  index = 0,
  colorIndex,
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);

  // Use provided color index or cycle through colors
  const bgColor = CARD_COLORS[(colorIndex ?? index) % CARD_COLORS.length];

  // Set up scroll-triggered parallax for the image
  useEffect(() => {
    if (!cardRef.current || !imageRef.current) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      // Parallax effect on image within card during scroll
      gsap.to(imageRef.current, {
        yPercent: 15,
        ease: 'none',
        scrollTrigger: {
          trigger: cardRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      });

      // Card entrance animation
      gsap.from(cardRef.current, {
        y: 60,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: cardRef.current,
          start: 'top 85%',
          once: true,
        },
        delay: index * 0.1,
      });
    }, cardRef);

    return () => ctx.revert();
  }, [index]);

  // Hover animations
  const handleMouseEnter = () => {
    if (!innerRef.current || !imageRef.current || !overlayRef.current) return;

    gsap.to(innerRef.current, {
      inset: '1.1em',
      duration: 0.6,
      ease: 'power2.out',
    });

    gsap.to(imageRef.current, {
      scale: 1.05,
      duration: 0.6,
      ease: 'power2.out',
    });

    gsap.to(overlayRef.current, {
      opacity: 1,
      duration: 0.4,
      ease: 'power2.out',
    });
  };

  const handleMouseLeave = () => {
    if (!innerRef.current || !imageRef.current || !overlayRef.current) return;

    gsap.to(innerRef.current, {
      inset: 0,
      duration: 0.6,
      ease: 'power2.out',
    });

    gsap.to(imageRef.current, {
      scale: 1,
      duration: 0.6,
      ease: 'power2.out',
    });

    gsap.to(overlayRef.current, {
      opacity: 0,
      duration: 0.4,
      ease: 'power2.out',
    });
  };

  return (
    <Link
      to={href}
      className="block"
      data-cursor
      data-cursor-text="View"
      data-cursor-magnetic
    >
      <div
        ref={cardRef}
        className="relative overflow-hidden rounded-2xl cursor-pointer"
        style={{
          aspectRatio: '7 / 4.1',
          backgroundColor: bgColor,
        }}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        {/* Inner container for inset animation */}
        <div
          ref={innerRef}
          className="absolute rounded-xl overflow-hidden"
          style={{ inset: 0 }}
        >
          {/* Image with parallax */}
          <img
            ref={imageRef}
            src={image}
            alt={title}
            className="w-full h-full object-cover"
            style={{
              transform: 'scale(1.1)', // Initial scale to allow parallax without gaps
            }}
            loading="lazy"
          />

          {/* Overlay */}
          <div
            ref={overlayRef}
            className="absolute inset-0 bg-black/30 flex flex-col justify-end p-6"
            style={{ opacity: 0 }}
          >
            <span className="text-white/70 text-sm uppercase tracking-wider mb-1">
              {category}
            </span>
            <h3 className="text-white text-2xl md:text-3xl font-bold">
              {title}
            </h3>
          </div>
        </div>
      </div>
    </Link>
  );
};

// Grid component for displaying work cards
export const WorkGrid: React.FC<{
  children: React.ReactNode;
  className?: string;
}> = ({ children, className = '' }) => {
  return (
    <div className={`grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 ${className}`}>
      {children}
    </div>
  );
};

// Featured work card (larger)
export const FeaturedWorkCard: React.FC<WorkCardProps> = (props) => {
  return (
    <div className="md:col-span-2">
      <WorkCard {...props} />
    </div>
  );
};

export default WorkCard;
