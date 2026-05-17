import { motion } from "framer-motion";

interface BlurRevealTextProps {
  text: string;
  className?: string;
  delay?: number;
  stagger?: number;
  /** "word" reveals word-by-word, "char" reveals letter-by-letter */
  by?: "word" | "char";
}

/**
 * Premium reveal: each unit (word or char) animates from
 * y: 110% + blur(10px) + opacity 0 → resting state.
 * Ease: expo.out equivalent.
 */
export default function BlurRevealText({
  text,
  className = "",
  delay = 0,
  stagger = 0.05,
  by = "word",
}: BlurRevealTextProps) {
  const units = by === "word" ? text.split(" ") : text.split("");

  return (
    <span
      className={className}
      style={{
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "center",
        gap: by === "word" ? "0 0.3em" : "0",
      }}
    >
      {units.map((unit, i) => (
        <span
          key={i}
          style={{
            display: "inline-block",
            overflow: "hidden",
            lineHeight: "inherit",
          }}
        >
          <motion.span
            style={{ display: "inline-block" }}
            initial={{ y: "110%", opacity: 0, filter: "blur(10px)" }}
            animate={{ y: "0%", opacity: 1, filter: "blur(0px)" }}
            transition={{
              duration: 1.05,
              delay: delay + i * stagger,
              ease: [0.16, 1, 0.3, 1],
            }}
          >
            {unit === " " ? " " : unit}
          </motion.span>
        </span>
      ))}
    </span>
  );
}
