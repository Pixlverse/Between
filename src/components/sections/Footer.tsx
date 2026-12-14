import { Reveal } from "@/components/motion/Reveal";
import { FacebookIcon, InstagramIcon, LinkedInIcon } from "@/components/ui/icons";
import { BrandName, Logo } from "@/components/ui/Logo";
import { footerNav, site } from "@/lib/site";
import { FooterMega } from "./FooterMega";

const socials = [
  { key: "facebook", label: "Facebook", Icon: FacebookIcon },
  { key: "instagram", label: "Instagram", Icon: InstagramIcon },
  { key: "linkedin", label: "LinkedIn", Icon: LinkedInIcon },
] as const;

export function Footer() {
  const live = socials.filter((s) => site.social[s.key]);
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <Reveal className="footer__brand" y={24}>
            <a href="#top" aria-label="between global, back to top">
              <Logo height={56} />
            </a>
            {live.length ? (
              <div className="footer__social">
                {live.map(({ key, label, Icon }) => (
                  <a key={key} href={site.social[key]} title={label} target="_blank" rel="noopener noreferrer">
                    <Icon />
                  </a>
                ))}
              </div>
            ) : null}
          </Reveal>
          <nav className="footer__nav" aria-label="Footer">
            <div>
              <b>Explore</b>
              {footerNav.explore.map((l) => (
                <a key={l.href} href={l.href} className="u-link">
                  {l.label}
                </a>
              ))}
            </div>
            <div>
              <b>Start</b>
              {footerNav.start.map((l) => (
                <a key={l.href} href={l.href} className="u-link">
                  {l.label}
                </a>
              ))}
            </div>
          </nav>
        </div>
        <div className="footer__bottom">
          <span>
            © 2026 <BrandName /> · Founders on every brief.
          </span>
          <span>
            Built for <BrandName /> by{" "}
            <a href="https://betweenglobal.com">
              <BrandName />
            </a>{" "}
            × <a href="https://pixlverse.in">Pixlverse</a> × <a href="https://ananthu.in">ananthu.in</a>
          </span>
        </div>
      </div>
      <FooterMega />
    </footer>
  );
}
