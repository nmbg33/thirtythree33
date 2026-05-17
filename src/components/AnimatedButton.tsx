import { useMemo } from "react";
import { Link } from "react-router-dom";
import MagneticButton from "./MagneticButton";

interface AnimatedButtonProps {
  children: string;
  href?: string;
  to?: string;
  onClick?: (e: React.MouseEvent) => void;
  className?: string;
  variant?: "outline-light" | "outline-dark" | "yellow" | "white";
  /** Enable cursor magnetic pull on hover. Default: true */
  magnetic?: boolean;
  /** Custom cursor label on hover. */
  cursorLabel?: string;
}

/**
 * Premium pill button:
 *   • Character cascade on hover (text-shadow trick, GPU-only)
 *   • Optional magnetic pull (GSAP quickTo, no re-renders)
 *   • Underline scribe that draws from center
 *   • Tied into CustomCursor via data-cursor attribute
 */
const AnimatedButton: React.FC<AnimatedButtonProps> = ({
  children,
  href,
  to,
  onClick,
  className = "",
  variant = "outline-light",
  magnetic = true,
  cursorLabel,
}) => {
  const characters = useMemo(
    () =>
      children.split("").map((char, index) => ({
        char: char === " " ? " " : char,
        index,
      })),
    [children],
  );

  const baseClasses =
    "group relative inline-flex items-center justify-center rounded-full px-8 py-3.5 text-sm font-medium uppercase tracking-[0.05em] overflow-hidden transition-colors duration-300";

  const variantClasses: Record<NonNullable<AnimatedButtonProps["variant"]>, string> = {
    "outline-light": "border-[1.5px] border-white text-white hover:bg-white hover:text-[#050505]",
    "outline-dark": "border-[1.5px] border-[#050505] text-[#050505] hover:bg-[#050505] hover:text-white",
    yellow: "bg-[#FFE500] text-[#050505] border-0",
    white: "bg-white text-[#050505] border-0",
  };

  const combinedClassName = `${baseClasses} ${variantClasses[variant]} ${className}`;

  const CharacterAnimation = () => (
    <span className="inline-flex overflow-hidden">
      {characters.map(({ char, index }) => (
        <span
          key={index}
          className="inline-block transition-transform duration-500 group-hover:-translate-y-[1.3em] group-hover:will-change-transform"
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

  const cursorProps = cursorLabel
    ? { "data-cursor": true, "data-cursor-text": cursorLabel }
    : { "data-cursor": true };

  const inner = (
    <>
      <CharacterAnimation />
    </>
  );

  let content: JSX.Element;
  if (to) {
    content = (
      <Link to={to} className={combinedClassName} onClick={onClick} {...cursorProps}>
        {inner}
      </Link>
    );
  } else if (href) {
    content = (
      <a
        href={href}
        className={combinedClassName}
        onClick={onClick}
        target={href.startsWith("http") ? "_blank" : undefined}
        rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
        {...cursorProps}
      >
        {inner}
      </a>
    );
  } else {
    content = (
      <button className={combinedClassName} onClick={onClick} {...cursorProps}>
        {inner}
      </button>
    );
  }

  if (!magnetic) return content;
  return <MagneticButton strength={0.25}>{content}</MagneticButton>;
};

export default AnimatedButton;
