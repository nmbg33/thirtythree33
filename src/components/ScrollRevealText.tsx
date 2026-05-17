import { motion } from "framer-motion";

interface ScrollRevealTextProps {
  text: string;
  className?: string;
}

/**
 * Word-by-word scroll-triggered reveal animation
 * Each word reveals as you scroll past it with clip-path masking
 */
export default function ScrollRevealText({ text, className = "" }: ScrollRevealTextProps) {
  const words = text.split(" ");

  return (
    <span className={className}>
      {words.map((word, i) => (
        <span
          key={i}
          style={{
            display: "inline-block",
            overflow: "hidden",
            clipPath: "polygon(0 0%, 0 100%, 100% 100%, 100% 0%)",
            marginRight: "0.25em",
          }}
        >
          <motion.span
            style={{ display: "inline-block" }}
            initial={{ y: "100%" }}
            whileInView={{ y: "0%" }}
            viewport={{ once: true, margin: "-5%" }}
            transition={{
              duration: 0.7,
              delay: i * 0.04,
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
