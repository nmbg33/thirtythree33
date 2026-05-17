import { motion } from "framer-motion";

interface ClipRevealTextProps {
  text: string;
  className?: string;
  delay?: number;
  stagger?: number;
}

/**
 * Word-by-word clip-path reveal animation
 * Matches the reference site's hero text animation technique
 */
export default function ClipRevealText({
  text,
  className = "",
  delay = 0,
  stagger = 0.08,
}: ClipRevealTextProps) {
  const words = text.split(" ");

  return (
    <span
      className={className}
      style={{
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "center",
        gap: "0 0.3em",
      }}
    >
      {words.map((word, i) => (
        <span
          key={i}
          style={{
            display: "inline-block",
            overflow: "hidden",
            clipPath: "polygon(0 0%, 0 100%, 100% 100%, 100% 0%)",
            lineHeight: "inherit",
          }}
        >
          <motion.span
            style={{ display: "inline-block", willChange: "transform" }}
            initial={{ y: "100%" }}
            animate={{ y: "0%" }}
            transition={{
              duration: 0.9,
              delay: delay + i * stagger,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </span>
  );
}
