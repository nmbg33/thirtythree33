import { CSSProperties, ImgHTMLAttributes } from "react";

interface SmartImageProps extends Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "srcSet"> {
  /**
   * Image slug, without extension or width suffix.
   * Example: "dsc-2577" → renders /img/flatburger/dsc-2577-{480,960,1600}.{avif,webp,jpg}
   */
  slug: string;
  /** Folder prefix under /img/. Default: "flatburger" */
  folder?: string;
  /** Responsive sizes string, e.g. "(min-width: 768px) 50vw, 100vw" */
  sizes?: string;
  /** Above-the-fold? Marks as eager + fetchpriority=high. */
  priority?: boolean;
  /** Optional aspect-ratio CSS string (e.g. "3 / 4") to prevent CLS */
  aspectRatio?: string;
  /** Object-fit override (default: cover) */
  fit?: CSSProperties["objectFit"];
}

const WIDTHS = [480, 960, 1600];

function srcset(folder: string, slug: string, ext: string) {
  return WIDTHS.map((w) => `/img/${folder}/${slug}-${w}.${ext} ${w}w`).join(", ");
}

export default function SmartImage({
  slug,
  folder = "flatburger",
  sizes = "100vw",
  priority = false,
  aspectRatio,
  fit = "cover",
  alt = "",
  className,
  style,
  ...rest
}: SmartImageProps) {
  const fallback = `/img/${folder}/${slug}-960.jpg`;

  const mergedStyle: CSSProperties = {
    objectFit: fit,
    ...(aspectRatio ? { aspectRatio } : null),
    ...style,
  };

  return (
    <picture>
      <source type="image/avif" srcSet={srcset(folder, slug, "avif")} sizes={sizes} />
      <source type="image/webp" srcSet={srcset(folder, slug, "webp")} sizes={sizes} />
      <img
        src={fallback}
        srcSet={srcset(folder, slug, "jpg")}
        sizes={sizes}
        alt={alt}
        loading={priority ? "eager" : "lazy"}
        decoding={priority ? "sync" : "async"}
        // @ts-expect-error fetchpriority is supported in modern browsers, not yet in TS lib
        fetchpriority={priority ? "high" : "auto"}
        className={className}
        style={mergedStyle}
        {...rest}
      />
    </picture>
  );
}
