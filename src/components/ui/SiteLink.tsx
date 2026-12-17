"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ComponentProps } from "react";
import { pages } from "@/lib/site";

/**
 * One link component for the whole site.
 * - "/#id" on the homepage becomes "#id", so it glides there instead of reloading.
 * - "#faq" (a section most pages have) falls back to the homepage's on pages without it.
 * - "/" on the homepage scrolls back to the top (and leaves the address clean).
 * - Other site paths go through Next's Link (prefetched, no full reload).
 * - Links to other sites (http/https) open in a new tab; mail and phone links stay plain.
 */
export function SiteLink({ href, ...rest }: Omit<ComponentProps<"a">, "href"> & { href: string }) {
  const path = usePathname();
  let to = href;
  if (path === pages.home && to.startsWith("/#")) to = to.slice(1);
  if (path === pages.home && to === "/") return <ToTop {...rest} />;
  if (to === "#faq" && !PAGES_WITH_FAQ.has(path)) to = "/#faq";

  if (to.startsWith("/")) return <Link href={to} {...rest} />;
  if (/^https?:/.test(to)) return <a href={to} target="_blank" rel="noopener noreferrer" {...rest} />;
  return <a href={to} {...rest} />;
}

/** A link to the top of this page that glides there, without adding "#top" to the address. */
export function ToTop({ onClick, ...rest }: Omit<ComponentProps<"a">, "href">) {
  return (
    <Link
      href="/"
      onClick={(e) => {
        onClick?.(e);
        e.preventDefault();
        // a tick later: Lenis stops any scroll when a link to a page is clicked, and this is one
        setTimeout(() => {
          if (window.__lenis) window.__lenis.scrollTo(0);
          else window.scrollTo({ top: 0, behavior: "smooth" });
        }, 0);
      }}
      {...rest}
    />
  );
}

const PAGES_WITH_FAQ = new Set<string>([pages.home, pages.what, pages.build]);
