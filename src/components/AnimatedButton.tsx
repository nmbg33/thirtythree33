import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';

interface AnimatedButtonProps {
  children: string;
  href?: string;
  to?: string;
  onClick?: () => void;
  className?: string;
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  icon?: React.ReactNode;
  iconPosition?: 'left' | 'right';
  disabled?: boolean;
  type?: 'button' | 'submit' | 'reset';
  magnetic?: boolean;
}

const AnimatedButton: React.FC<AnimatedButtonProps> = ({
  children,
  href,
  to,
  onClick,
  className = '',
  variant = 'primary',
  size = 'md',
  icon,
  iconPosition = 'right',
  disabled = false,
  type = 'button',
  magnetic = true,
}) => {
  // Split text into characters for stagger animation
  const characters = useMemo(() => {
    return children.split('').map((char, index) => ({
      char: char === ' ' ? '\u00A0' : char, // Preserve spaces
      index,
    }));
  }, [children]);

  // Size classes
  const sizeClasses = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg',
  };

  // Variant classes
  const variantClasses = {
    primary: 'bg-gradient-to-r from-amber-500 to-orange-600 text-white hover:from-amber-400 hover:to-orange-500',
    secondary: 'bg-zinc-900 text-white hover:bg-zinc-800',
    outline: 'bg-transparent border-2 border-zinc-900 text-zinc-900 hover:bg-zinc-900 hover:text-white',
  };

  const baseClasses = `
    relative inline-flex items-center justify-center gap-2
    font-semibold rounded-full overflow-hidden
    transition-all duration-300 ease-out
    ${sizeClasses[size]}
    ${variantClasses[variant]}
    ${disabled ? 'opacity-50 cursor-not-allowed' : ''}
    ${className}
  `.trim();

  // Character animation component
  const CharacterAnimation = () => (
    <span className="relative inline-flex overflow-hidden h-[1.3em]">
      {/* Original text */}
      <span className="inline-flex">
        {characters.map(({ char, index }) => (
          <span
            key={`original-${index}`}
            className="inline-block transition-transform duration-400 ease-[cubic-bezier(0.625,0.5,0,1)] group-hover:-translate-y-[1.3em]"
            style={{
              transitionDelay: `${index * 0.02}s`,
            }}
          >
            {char}
          </span>
        ))}
      </span>

      {/* Clone text (appears from below) */}
      <span className="absolute top-[1.3em] left-0 inline-flex">
        {characters.map(({ char, index }) => (
          <span
            key={`clone-${index}`}
            className="inline-block transition-transform duration-400 ease-[cubic-bezier(0.625,0.5,0,1)] group-hover:-translate-y-[1.3em]"
            style={{
              transitionDelay: `${index * 0.02}s`,
            }}
          >
            {char}
          </span>
        ))}
      </span>
    </span>
  );

  // Content with icon
  const content = (
    <>
      {icon && iconPosition === 'left' && (
        <span className="transition-transform duration-300 group-hover:-translate-x-0.5">
          {icon}
        </span>
      )}
      <CharacterAnimation />
      {icon && iconPosition === 'right' && (
        <span className="transition-transform duration-300 group-hover:translate-x-0.5">
          {icon}
        </span>
      )}
    </>
  );

  // Data attributes for cursor
  const dataAttrs = {
    'data-cursor': true,
    'data-cursor-magnetic': magnetic,
  };

  // Render as Link (internal)
  if (to && !disabled) {
    return (
      <Link
        to={to}
        className={`group ${baseClasses}`}
        {...dataAttrs}
      >
        {content}
      </Link>
    );
  }

  // Render as anchor (external)
  if (href && !disabled) {
    return (
      <a
        href={href}
        className={`group ${baseClasses}`}
        target="_blank"
        rel="noopener noreferrer"
        {...dataAttrs}
      >
        {content}
      </a>
    );
  }

  // Render as button
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`group ${baseClasses}`}
      {...dataAttrs}
    >
      {content}
    </button>
  );
};

export default AnimatedButton;
