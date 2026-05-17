import { motion } from "framer-motion";

const photos = [
  "/Flat%20burger%20slike/DSC_2684.JPEG",
  "https://images.unsplash.com/photo-1497366216548-37526070297c?w=480&h=640&fit=crop",
  "/Flat%20burger%20slike/IMG_1630.JPG",
  "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=480&h=640&fit=crop",
  "/Flat%20burger%20slike/DSC_2662.JPEG",
];

/**
 * Horizontal auto-scrolling photo strip
 * 5 photos that loop infinitely
 */
export default function PhotoStrip() {
  // Duplicate photos for seamless loop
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
        {doubled.map((src, i) => (
          <div
            key={i}
            className="flex-shrink-0 w-[200px] md:w-[240px] h-[280px] md:h-[320px] rounded-xl overflow-hidden"
          >
            <img
              src={src}
              alt=""
              className="w-full h-full object-cover"
              loading="lazy"
            />
          </div>
        ))}
      </motion.div>
    </section>
  );
}
