import Image from "next/image";
import { Reveal, SplitHeading } from "@/components/motion/Reveal";
import { FacebookIcon, InstagramIcon, LinkedInIcon } from "@/components/ui/icons";
import { BrandName, Logo } from "@/components/ui/Logo";
import { SiteLink, ToTop } from "@/components/ui/SiteLink";
import { footerNav, site } from "@/lib/site";

const socials = [
  { key: "facebook", label: "Facebook", Icon: FacebookIcon },
  { key: "instagram", label: "Instagram", Icon: InstagramIcon },
  { key: "linkedin", label: "LinkedIn", Icon: LinkedInIcon },
] as const;

const PIXELS = 48;

export function Footer() {
  const live = socials.filter((s) => site.social[s.key]);
  return (
    <footer className="footer">
      <div className="container">
        <div className="foot">
          <div className="foot__brand">
            <SiteLink href="/" aria-label="between global, home">
              <Logo height={44} />
            </SiteLink>
            <SplitHeading as="h2" text={"Founders on\nevery brief."} accent={["brief."]} className="foot__line" />
            {live.length ? (
              <div className="footer__social">
                {live.map(({ key, label, Icon }) => (
                  <a key={key} href={site.social[key]} title={label} target="_blank" rel="noopener noreferrer">
                    <Icon />
                  </a>
                ))}
              </div>
            ) : null}
          </div>

          <nav className="foot__nav" aria-label="Footer">
            <div>
              <b>Explore</b>
              {footerNav.explore.map((l) => (
                <SiteLink key={l.href} href={l.href} className="u-link">
                  {l.label}
                </SiteLink>
              ))}
            </div>
            <div>
              <b>Start</b>
              {footerNav.start.map((l) => (
                <SiteLink key={l.href} href={l.href} className="u-link">
                  {l.label}
                </SiteLink>
              ))}
            </div>
          </nav>

          <Reveal className="foot__up-wrap" y={20}>
            <ToTop className="foot__up" aria-label="Back to top">
              <span aria-hidden="true">↑</span>
            </ToTop>
          </Reveal>
        </div>

        {/* a horizon of the logo's square: it ripples on its own and lights up under the pointer */}
        <div className="pixels" aria-hidden="true">
          {Array.from({ length: PIXELS }, (_, i) => (
            <span key={i} style={{ ["--i" as string]: i }} />
          ))}
        </div>

        <div className="footer__bottom">
          <span>
            © 2026 <BrandName />
          </span>
          <span className="foot__credit">
            Built for <BrandName /> by{" "}
            <a href="https://betweenglobal.com" target="_blank" rel="noopener noreferrer">
              <BrandName />
            </a>{" "}
            ×{" "}
            <a href="https://pixlverse.in" className="foot__pixlverse" aria-label="Pixlverse" target="_blank" rel="noopener noreferrer">
              <Image src="/brand/pixlverse-light.png" alt="Pixlverse" width={800} height={203} />
            </a>{" "}
            × <a href="https://ananthu.in" target="_blank" rel="noopener noreferrer">ananthu.in</a>
          </span>
        </div>
      </div>
    </footer>
  );
}
