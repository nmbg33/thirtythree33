import { useI18n } from "../i18n/I18nProvider";

/**
 * Yellow Statement Section - Bold text marquee
 * Matches the reference site's yellow section with huge text
 */
export default function MarqueeSection() {
  const { lang } = useI18n();

  const items = lang === "sr"
    ? ["WEB DIZAJN", "STRATEGIJA BRENDA", "RAZVOJ", "RAST"]
    : ["WEB DESIGN", "BRAND STRATEGY", "DEVELOPMENT", "GROWTH"];

  return (
    <section className="marquee-section">
      <div className="marquee-container">
        <div className="marquee-content">
          {items.map((item, i) => (
            <span key={i} className="marquee-item">{item}</span>
          ))}
        </div>
        <div className="marquee-content" aria-hidden="true">
          {items.map((item, i) => (
            <span key={`dup-${i}`} className="marquee-item">{item}</span>
          ))}
        </div>
      </div>
    </section>
  );
}
