import type { ReactNode } from "react";
import { ArrowIcon } from "./icons";

type Variant = "primary" | "ghost" | "dark" | "whatsapp";

/** Link styled as a button. External links open in a new tab. */
export function ButtonLink({
  href,
  children,
  variant = "primary",
  arrow = false,
  className,
}: {
  href: string;
  children: ReactNode;
  variant?: Variant;
  arrow?: boolean;
  className?: string;
}) {
  const external = href.startsWith("http");
  return (
    <a
      href={href}
      className={`btn btn--${variant} ${className ?? ""}`}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      <span className="btn__label">{children}</span>
      {arrow ? <ArrowIcon className="btn__arrow" /> : null}
    </a>
  );
}
