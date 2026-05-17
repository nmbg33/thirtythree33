import { useMemo } from "react";
import { Link } from "react-router-dom";

interface AnimatedButtonProps {
  children: string;
  href?: string;
  to?: string;
  onClick?: (e: React.MouseEvent) => void;
  className?: string;
  variant?: "outline-light" | "outline-dark" | "yellow" | "white";
}

/**
 * Premium button with character-by-character rolling text animation on hover
 * Each character slides up revealing a shadow copy below, creating a wave effect
 * Matches the reference site's button animation exactly
 */
const AnimatedButton: React.FC<AnimatedButtonProps> = ({
  children,
  href,
  to,
  onClick,
  className = "",
  variant = "outline-light",
}) => {
  // Split text into characters for stagger animation
  const characters = useMemo(() => {
    return children.split("").map((char, index) => ({
      char: char === " " ? "\u00A0" : char,
      index,
    }));
  }, [children]);

  // Base styles matching reference
  const baseClasses = `
    group relative inline-flex items-center justify-center
    rounded-full px-8 py-3.5 text-sm font-medium uppercase tracking-[0.05em]
    overflow-hidden transition-colors duration-300
  `.trim();

  // Variant styles
  const variantClasses = {
    "outline-light": "border-[1.5px] border-white text-white",
    "outline-dark": "border-[1.5px] border-[#050505] text-[#050505]",
    "yellow": "bg-[#FFE500] text-[#050505] border-0",
    "white": "bg-white text-[#050505] border-0",
  };

  // Character animation with text-shadow technique
  const CharacterAnimation = () => (
    <span className="inline-flex overflow-hidden">
      {characters.map(({ char, index }) => (
        <span
          key={index}
          className="inline-block transition-transform duration-500 group-hover:-translate-y-[1.3em] will-change-transform"
          style={{
            transitionTimingFunction: "cubic-bezier(0.625, 0.05, 0, 1)",
            transitionDelay: `${index * 0.02}s`,
            textShadow: "0 1.3em currentColor",
          }}
        >
          {char}
        </span>
      ))}
    </span>
  );

  const combinedClassName = `${baseClasses} ${variantClasses[variant]} ${className}`;

  // Render as Link (internal)
  if (to) {
    return (
      <Link to={to} className={combinedClassName} onClick={onClick}>
        <CharacterAnimation />
      </Link>
    );
  }

  // Render as anchor (external)
  if (href) {
    return (
      <a
        href={href}
        className={combinedClassName}
        onClick={onClick}
        target={href.startsWith("http") ? "_blank" : undefined}
        rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
      >
        <CharacterAnimation />
      </a>
    );
  }

  // Render as button
  return (
    <button className={combinedClassName} onClick={onClick}>
      <CharacterAnimation />
    </button>
  );
};

export default AnimatedButton;
