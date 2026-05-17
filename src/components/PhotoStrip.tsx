import { motion } from "framer-motion";
import SmartImage from "./SmartImage";

type StripPhoto =
  | { kind: "local"; slug: string }
  | { kind: "remote"; src: string };

const photos: StripPhoto[] = [
  { kind: "local", slug: "dsc-2684" },
  { kind: "remote", src: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=480&h=640&fit=crop&q=70" },
  { kind: "local", slug: "img-1630" },
  { kind: "remote", src: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=480&h=640&fit=crop&q=70" },
  { kind: "local", slug: "dsc-2662" },
];

/**
 * Horizontal auto-scrolling photo strip.
 * 5 photos that loop infinitely.
 */
export default function PhotoStrip() {
  const doubled = [...photos, ...photos];

  return (
    <section className="py-10 overflow-hidden bg-white">
      <motion.div
        className="flex gap-4 animate-photo-strip"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        {doubled.map((photo, i) => (
          <div
            key={i}
            className="flex-shrink-0 w-[200px] md:w-[240px] h-[280px] md:h-[320px] rounded-xl overflow-hidden"
          >
            {photo.kind === "local" ? (
              <SmartImage
                slug={photo.slug}
                alt=""
                sizes="(min-width: 768px) 240px, 200px"
                className="w-full h-full"
              />
            ) : (
              <img
                src={photo.src}
                alt=""
                className="w-full h-full object-cover"
                loading="lazy"
                decoding="async"
              />
            )}
          </div>
        ))}
      </motion.div>
    </section>
  );
}
