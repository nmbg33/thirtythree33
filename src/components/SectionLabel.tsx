interface SectionLabelProps {
  /** Two-digit section number, e.g. "01" */
  number: string;
  /** Short label, e.g. "Selected Work" */
  label: string;
  /** Dot accent color. Default yellow. */
  dotColor?: string;
  /** Force text color (else inherits) */
  color?: "light" | "dark";
  className?: string;
}

/**
 * Editorial section marker.
 * Renders: ( 01 )   • Selected Work
 *
 * Awwwards / Locomotive / Active Theory pattern — small mono label
 * that anchors each section in a numbered narrative.
 */
export default function SectionLabel({
  number,
  label,
  dotColor = "#FFE500",
  color = "dark",
  className = "",
}: SectionLabelProps) {
  const textColor = color === "light" ? "text-white/60" : "text-neutral-500";
  const numColor = color === "light" ? "text-white/40" : "text-neutral-400";
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <span className={`text-xs font-mono tracking-tight ${numColor}`}>
        ({number})
      </span>
      <span
        className="w-1.5 h-1.5 rounded-full"
        style={{ background: dotColor }}
        aria-hidden="true"
      />
      <span className={`text-xs uppercase tracking-[0.18em] ${textColor}`}>
        {label}
      </span>
    </div>
  );
}
