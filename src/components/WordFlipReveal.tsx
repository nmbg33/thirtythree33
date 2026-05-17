import { motion } from "framer-motion";

interface WordFlipRevealProps {
  text: string;
  className?: string;
}

/**
 * Word-by-word scroll reveal with double-text flip effect
 * Each word has a ghost/shadow copy that flips away as the main text flips in
 * Matches the reference site's signature "CREATIVE-FIRST" animation
 */
export default function WordFlipReveal({ text, className = "" }: WordFlipRevealProps) {
  const words = text.split(" ");

  return (
    <span className={className}>
      {words.map((word, i) => (
        <span
          key={i}
          className="relative inline-block mr-[0.25em]"
          style={{ clipPath: "polygon(0 0%, 0 100%, 100% 100%, 100% 0%)" }}
        >
          {/* Ghost/shadow copy — slightly blurred, flips up and away */}
          <motion.span
            className="absolute left-0 top-0 opacity-30 blur-[0.5px]"
            style={{ display: "inline-block" }}
            initial={{ y: "0%" }}
            whileInView={{ y: "-100%" }}
            viewport={{ once: true, margin: "-5%" }}
            transition={{
              duration: 0.8,
              delay: i * 0.04,
              ease: [0.22, 1, 0.36, 1],
            }}
            aria-hidden="true"
          >
            {word}
          </motion.span>
          {/* Main copy — flips up from below */}
          <motion.span
            style={{ display: "inline-block" }}
            initial={{ y: "100%" }}
            whileInView={{ y: "0%" }}
            viewport={{ once: true, margin: "-5%" }}
            transition={{
              duration: 0.8,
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
