import type { ReactNode } from "react";
import { ArrowIcon } from "./icons";
import { SiteLink } from "./SiteLink";

type Variant = "primary" | "ghost" | "outline" | "dark" | "whatsapp";

/** Link styled as a button. External links open in a new tab; site paths navigate without a reload. */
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
  const cls = `btn btn--${variant} ${className ?? ""}`;
  const inner = (
    <>
      <span className="btn__label">{children}</span>
      {arrow ? <ArrowIcon className="btn__arrow" /> : null}
    </>
  );
  if (external)
    return (
      <a href={href} className={cls} target="_blank" rel="noopener noreferrer">
        {inner}
      </a>
    );
  return (
    <SiteLink href={href} className={cls}>
      {inner}
    </SiteLink>
  );
}
