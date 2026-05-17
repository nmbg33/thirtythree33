/**
 * Accessibility: skip-to-main link.
 * Visually hidden until keyboard-focused, then visible in top-left corner.
 * First Tab press should land on it.
 */
export default function SkipLink() {
  return (
    <a
      href="#main"
      className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[10000] focus:px-4 focus:py-2 focus:rounded-full focus:bg-[#FFE500] focus:text-[#050505] focus:text-sm focus:font-medium focus:outline-none focus:ring-2 focus:ring-[#0a0a0a]"
    >
      Skip to content
    </a>
  );
}
