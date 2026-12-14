import Image from "next/image";
import slate from "../../../public/brand/logo-slate.png";
import light from "../../../public/brand/logo-light.png";

/**
 * The between global logo.
 * `tone="light"` is for dark backgrounds, `tone="slate"` for light ones.
 * `height` is the rendered height in px; width follows the logo's proportions.
 */
export function Logo({
  height = 34,
  tone = "light",
  priority = false,
  className,
}: {
  height?: number;
  tone?: "light" | "slate";
  priority?: boolean;
  className?: string;
}) {
  const src = tone === "light" ? light : slate;
  const width = Math.round((src.width / src.height) * height);
  return (
    <Image
      src={src}
      alt="between global"
      width={width}
      height={height}
      priority={priority}
      className={`logo ${className ?? ""}`}
      sizes={`${width}px`}
    />
  );
}

/** Inline brand name used inside running text. */
export function BrandName() {
  return (
    <span className="brand-name">
      <b>between</b>
      <span>global</span>
    </span>
  );
}
